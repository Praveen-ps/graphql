import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { resolvers } from "./schema/resolver.js";
import { typeDefs } from "./schema/typeDefs.js";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

const startServer = async () => {
  await connectDB();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });

  console.log("server running at ", url);
};

startServer();
