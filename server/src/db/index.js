import { JSONFilePreset } from 'lowdb/node';

// Initialize the database with default data
const defaultData = { assignments: [], submissions: [] };
const db = await JSONFilePreset('db.json', defaultData);

export { db };
