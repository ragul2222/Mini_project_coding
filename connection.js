import { MongoClient } from "mongodb";
const uri = process.env.MONGODB_URI || "mongodb+srv://ragulrr:1234@cluster0.1pmecwu.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

try {
await client.connect();
await client.db("admin").command({ ping: 1 });
console.log(
   "Pinged your deployment. You successfully connected to MongoDB!"
);
} catch(err) {
   console.error(err);
}

let db = client.db("db");

export default db;