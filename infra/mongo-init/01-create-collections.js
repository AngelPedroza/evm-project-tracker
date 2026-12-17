// Runs once, the first time the MongoDB container starts with an empty volume.
// The whole model lives in one collection: each project is a single document
// that embeds its activities and their progress updates.
const DATABASE_NAME = 'evm_project_tracker';
const PROJECTS_COLLECTION = 'projects';

const database = db.getSiblingDB(DATABASE_NAME);
database.createCollection(PROJECTS_COLLECTION);

print(`Created collection "${PROJECTS_COLLECTION}" in database "${DATABASE_NAME}".`);
