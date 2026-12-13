import { inspect } from "node:util";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products");

await products.createIndex({ "categories.id": 1 });

const result = await products
  .find({ "categories.id": "accessories" })
  .toArray();

console.log("Exo index - Produits de la catégorie accessories :");
console.log(
  inspect(result, {
    depth: null,
    colors: true,
  }),
);

const explain = await products
  .find({ "categories.id": "accessories" })
  .explain();

console.log("Exo index - Explain :");
console.log(
  inspect(explain.queryPlanner.winningPlan, {
    depth: null,
    colors: true,
  }),
);

await client.close();
