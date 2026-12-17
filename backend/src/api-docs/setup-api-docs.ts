import { readFileSync } from 'node:fs';
import type { INestApplication } from '@nestjs/common';
import { type OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import { load } from 'js-yaml';

/** The contract written first and shared with the frontend: `docs/openapi.yaml` at the repository root. */
const CONTRACT_FILE = new URL('../../../docs/openapi.yaml', import.meta.url);
const CONTRACT_ENCODING = 'utf8';

export const API_DOCS_PATH = 'api-docs';

/**
 * Serves the API contract as it is written, without generating it from the code:
 * Swagger UI at `/api-docs`, and the document at `/api-docs-json` and `/api-docs-yaml`.
 */
export function setupApiDocs(app: INestApplication): void {
  const contract = load(
    readFileSync(CONTRACT_FILE, CONTRACT_ENCODING),
  ) as OpenAPIObject;
  SwaggerModule.setup(API_DOCS_PATH, app, contract);
}
