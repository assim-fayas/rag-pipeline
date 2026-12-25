import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({
    url: process.env.qdrant_url ,
    apiKey:process.env.qdrant_api_key,
});


await client.createCollection("items", {
    vectors: { size: 384, distance: "Cosine" },
});