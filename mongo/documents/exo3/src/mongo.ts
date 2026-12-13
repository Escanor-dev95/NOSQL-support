import { inspect } from "node:util";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products");

// Document obtenu : { _id: "product-1", stock: { quantity: 8 } }
await products.updateOne(
  { name: "Laptop Pro 14" },
  {
    $set: { "stock.quantity": 8 },
  },
);

const result = await products.findOne({ name: "Laptop Pro 14" });

console.log("Exo 3 - Produit modifié :");
console.log(
  inspect(result, {
    depth: null,
    colors: true,
  }),
);

await client.close();
