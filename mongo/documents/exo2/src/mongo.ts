import { inspect } from "node:util";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products");

const result = await products.find().toArray();

console.log("Exo 2 - Tous les produits :");
console.log(
  inspect(result, {
    depth: null,
    colors: true,
  }),
);

const products2 = await products
  .find({
    variants: {
      $elemMatch: {
        price: { $lt: 1600 },
        stock: { $gt: 0 },
      },
    },
  })
  .toArray();

console.log("Exo 2 - Produits avec un prix inférieur à 1600 :");
console.log(
  inspect(products2, {
    depth: null,
    colors: true,
  }),
);

await client.close();
