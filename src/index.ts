import { serve } from "@hono/node-server";
import { router } from "./controller/index.js";
import { Hono } from "hono";
import { serveStatic } from "hono/bun";

const app = new Hono();

app.get("/static/*", serveStatic({}));

app.route("/", router);

export default app;
