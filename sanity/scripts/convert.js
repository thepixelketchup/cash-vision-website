import fs from "fs";

const raw = JSON.parse(fs.readFileSync("reviews.json", "utf8"));

const transformed = raw.map((item) => ({
    _id: `review-${item.review_id}`,
    _type: "review",
    ...item,
    author_id: String(item.author_id),
    reviews_id: String(item.reviews_id),
}));

const ndjson = transformed.map(JSON.stringify).join("\n");

fs.writeFileSync("reviews.ndjson", ndjson);

console.log("Conversion complete.");
