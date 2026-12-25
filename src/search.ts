import client from "./qdranrtclient.ts";

const queryText = "veg curry";

const results = await client.query("items", {
    query: {
        text: queryText,
        model: process.env.model_name || "text-embedding-3-small",
    },
    with_payload: true,
    limit: 5,
});

for (const result of results.points) {

    console.log(`Item: ${result.payload?.item_name || "N/A"}`);
    console.log(`Score: ${result.score}`);
    console.log(`Description: ${result.payload?.description || "N/A"}`);
    console.log(`Price: ${result.payload?.price || "N/A"}`);
    console.log("---");
}


