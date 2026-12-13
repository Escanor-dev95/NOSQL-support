import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [
    {
      host: process.env.VALKEY_HOST!,
      port: 6379,
    },
  ],
});

await valkey.set("counter:product:1:views", "0");
await valkey.incr("counter:product:1:views");
console.log("1. vues :", await valkey.get("counter:product:1:views"));

await valkey.hset("session:abc", {
  userId: "user:1",
  country: "FR",
});
await valkey.expire("session:abc", 1800);
console.log("2. session :", await valkey.hgetall("session:abc"));

await valkey.lpush("recent:products", ["product:1", "product:4", "product:9"]);
console.log("3. récents :", await valkey.lrange("recent:products", 0, 19));

await valkey.sadd("online:users", ["user:1", "user:2"]);
console.log(
  "4. user:1 connecté :",
  await valkey.sismember("online:users", "user:1"),
);

await valkey.zadd("leaderboard:products", [
  {
    element: "product:1",
    score: 120,
  },
  {
    element: "product:2",
    score: 42,
  },
]);
await valkey.zincrby("leaderboard:products", 1, "product:1");
console.log(
  "5. classement :",
  await valkey.zrange("leaderboard:products", {
    start: 0,
    end: 9,
  }),
);

const product = {
  id: "product:1",
  name: "Laptop Pro 14",
  price: 1499,
};
await valkey.set("cache:product:1", JSON.stringify(product), {
  expiry: {
    type: "EX",
    count: 60,
  },
});
console.log("6. cache :", await valkey.get("cache:product:1"));
