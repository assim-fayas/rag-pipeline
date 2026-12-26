import client from "./qdranrtclient.ts";

const queryText = "what is the meaning of life?";

const results = await client.query("quotes", {
    query: {
        text: queryText,
        model: process.env.model_name || "text-embedding-3-small",
    },
    with_payload: true,
    limit: 5,
});

for (const result of results.points) {

    console.log(`Quote: ${result.payload?.quotes || "N/A"}`);
    console.log(`Author: ${result.payload?.author || "N/A"}`);
    console.log(`Score: ${result.score}`);
    console.log("---");
}


