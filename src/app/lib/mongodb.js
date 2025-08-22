import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGODB_URI;
console.log(process.env.MONGODB_URI)
if (!uri) {
  throw new Error("⚠️ Please add your Mongo URI to .env.local");
}

const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
};

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  // Dev mode এ একবারই connect হবে (Hot reload এ multiple connection এড়াতে)
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // Production এ নতুন connection
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;
