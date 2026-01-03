import { MongoClient } from "mongodb";

export let client: MongoClient | null = null;

const connect = async () => {
	try {
		if (client) {
			return client.db("better-auth-db");
		}

		client = new MongoClient(process.env.MONGODB_URI!);
		await client.connect();

		console.log("Connected to MongoDB");

		return client.db("better-auth-db");
	} catch (error) {
		console.log("Error connecting to the database: ", error);
		throw error;
	}
};

export default connect;
