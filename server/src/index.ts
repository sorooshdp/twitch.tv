import cors from "cors";
import express from "express";
import http from "http";
import mongoose from "mongoose";
import { config } from "./config.js";
import { registerSocketServer } from "./io/io.js";
import { customCors } from "./middlewares/cors.js";
import Channel from "./models/Channel.js";
import Message from "./models/Message.js";
import User from "./models/User.js";
import authRoutes from "./routes/authRoutes.js";
import channelsRoutes from "./routes/channelsRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: config.corsOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Access-Control-Allow-Headers, content-type, Origin,Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers, Authorization",
    ],
    credentials: true,
  }),
);
// app.use(customCors);
app.options("*", cors());

app.use("/api/auth", authRoutes);
app.use("/api/channels", channelsRoutes);
app.use("/api/settings", settingsRoutes);

const server = http.createServer(app);

registerSocketServer(server);

mongoose
  .connect(config.mongoUrl)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Database connection failed.");
    console.error(err);
  });

server.listen(config.port, () => {
  console.log(`Server is listening on port ${config.port}`);
});
