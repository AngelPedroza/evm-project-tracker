import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import {
  Error as MongooseError,
  isObjectIdOrHexString,
  Model,
  mongo,
} from 'mongoose';
import { ConcurrencyConflict } from '../../application/errors.js';
import type { ProjectRepository } from '../../application/ports/project-repository.js';
import { ProjectNotFound } from '../../domain/errors.js';
import type { Project } from '../../domain/project.js';
import { toDomain, toPersistence } from './project.mapper.js';
import {
  Project as ProjectSchemaClass,
  type ProjectDocument,
} from './schemas/project.schema.js';

const DUPLICATE_KEY_ERROR_CODE = 11000;

// `createdAt` comes from the schema timestamps. Two projects created in the
// same millisecond keep the order of their ids, which also grow over time.
const NEWEST_FIRST = { createdAt: 'desc', _id: 'desc' } as const;

type ProjectModel = Model<
  ProjectSchemaClass,
  object,
  object,
  object,
  ProjectDocument
>;

// Each aggregate handed out remembers the document it was loaded from. Saving
// writes the aggregate back through that document, so Mongoose only updates
// MongoDB when the stored version is still the one that was loaded.
@Injectable()
export class MongooseProjectRepository implements ProjectRepository {
  private readonly loadedDocuments = new WeakMap<Project, ProjectDocument>();

  constructor(
    @InjectModel(ProjectSchemaClass.name)
    private readonly projectModel: ProjectModel,
  ) {}

  async findAll(): Promise<Project[]> {
    const documents = await this.projectModel.find().sort(NEWEST_FIRST);
    return documents.map((document) => this.handOut(document));
  }

  async getById(projectId: string): Promise<Project> {
    if (!isObjectIdOrHexString(projectId)) {
      throw new ProjectNotFound(projectId);
    }
    const document = await this.projectModel.findById(projectId);
    if (!document) {
      throw new ProjectNotFound(projectId);
    }
    return this.handOut(document);
  }

  async save(project: Project): Promise<void> {
    const document =
      this.loadedDocuments.get(project) ?? new this.projectModel();
    document.set(toPersistence(project));
    try {
      await document.save();
    } catch (error) {
      throw isConflict(error) ? new ConcurrencyConflict(project.id) : error;
    }
    this.loadedDocuments.set(project, document);
  }

  async delete(projectId: string): Promise<void> {
    if (!isObjectIdOrHexString(projectId)) {
      throw new ProjectNotFound(projectId);
    }
    const { deletedCount } = await this.projectModel.deleteOne({
      _id: projectId,
    });
    if (deletedCount === 0) {
      throw new ProjectNotFound(projectId);
    }
  }

  private handOut(document: ProjectDocument): Project {
    const project = toDomain(document);
    this.loadedDocuments.set(project, document);
    return project;
  }
}

// The stored project changed, was deleted, or already exists under that id.
function isConflict(error: unknown): boolean {
  return (
    error instanceof MongooseError.VersionError ||
    error instanceof MongooseError.DocumentNotFoundError ||
    (error instanceof mongo.MongoServerError &&
      error.code === DUPLICATE_KEY_ERROR_CODE)
  );
}
