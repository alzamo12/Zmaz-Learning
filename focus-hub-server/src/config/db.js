import { MongoClient, ServerApiVersion } from "mongodb";
import config from "./env.js";

const uri = `mongodb+srv://${encodeURIComponent(config.db_user)}:${encodeURIComponent(config.db_pass)}@cluster0.g8eto.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },

  // connection pool settings for each backend process
  maxPoolSize: 10, // maximum number of connections in the pool
  minPoolSize: 0, // minimum number of connections in the pool
  maxIdleTimeMS: 60000, // maximum idle time for a connection in the pool
  serverSelectionTimeoutMS: 5000, // maximum time to wait for a server selection
});

export let db;
let dbPromise;

export const dbConnect = async () => {
  if (db) {
    return db;
  }

  if (!dbPromise) {
    dbPromise = client.connect()
      .then(() => {
        db = client.db("focusHub");
        console.log("MongoDB connected successfully");
        return db;
      }).catch(error => {
        dbPromise = null; // Reset dbPromise on failure 
        throw error;
      })
  }
  return dbPromise
};

export const getDB = () => {
  if (!db) {
    throw new Error("Database is not connected. Call dbConnect() first.");
  }
  return db;
};

export const getCollection = (name) => {
  const database = getDB();
  return database.collection(name);
};