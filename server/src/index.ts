import express from "express";
import { createClient } from "redis";

const client = createClient();
client.on("error", (err) => console.log("Redis error", err));
const app = express();
app.use(express.json());

async function startServer() {
  try {
    await client.connect();
    console.log("connected to redis");
  } catch (error) {
    console.error("Failed to connect to Redis", error);
  }
}

startServer();
app.post("/submit", async (req, res) => {
  const { p_id, code, userId, language } = req.body;
  //store in main database
  try {
    await client.lPush(
      "submission",
      JSON.stringify({ p_id, code, userId, language })
    );
    res.json({ message: "Submission recieved" });
  } catch (error) {
    console.log(error);
    res.json({
      message: "Internal server error",
    });
  }
});

app.listen(8080, () => {
  console.log("Server is listenning on port 8080");
});
