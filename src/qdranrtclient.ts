import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const client = new QdrantClient({
    url: process.env.qdrant_url ,
    apiKey:process.env.qdrant_api_key,
})


export default client;