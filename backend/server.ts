import express, { type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import clothesItems from "./models/clothesitem";

const server: Express = express();
const port: Number = 3000;
const { MONGO_URI } = process.env;

server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());
if (!MONGO_URI) {
  throw new Error("Mongo uri is not found in .env file");
}
mongoose
  .connect(MONGO_URI)
  .then(() =>
    server.listen(port, () => {
      console.log(`connected to db \n server is listening on port ${port}`);
    }),
  )
  .catch((error) => console.log(error));

//routes

server.get("/", (request, response) => {
  response.send("server is live");
});

//GET data api route
server.get("/data", async (request, response) => {
  try {
    const data = await clothesItems.find();
    console.log(data);
    response.status(200).send(data);
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

//post route to add a clothing item to the the database

server.post("/data", async (request, response) => {
  const {
    id,
    name,
    image,
    fit,
    catageory,
    size,
    color,
    description,
    price,
    quantity,
    itemQuantity,
  } = request.body;
  const newArticle = new clothesItems({
    id,
    name,
    image,
    fit,
    catageory,
    size,
    color,
    description,
    price,
    quantity,
    itemQuantity,
  });
  try {
    await newArticle.save();
    response.status(201).send({
      message: "the new item with id ${id} has been added successfully",
    });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

server.delete("/data/:id", async (request, response) => {
  try {
    const deletedItem = await clothesItems.findOneAndDelete({
      id: Number(request.params.id),
    });
    if (!deletedItem) {
      return response.status(404).send({ message: "Item not found" });
    }
    response.status(200).send({
      message: `Item with id ${request.params.id} deleted successfully`,
    });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});
