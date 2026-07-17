import app from "./app.js";
import connectDB from "./config/db.js";
import env from "./config/env.js";

let server;

const shutdown = (signal) => {
  if (!server) {
    process.exit(0);
  }

  console.log(`Received ${signal}, closing server`);

  server.close(() => {
    process.exit(0);
  });
};

const startServer = async () => {
  try {
    await connectDB();

    server = app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server");
    console.error(error);
    process.exit(1);
  }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();
