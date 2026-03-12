import { Hono } from "hono";
import { getProducts } from "../model/products.js";
import { buildPage, buildProducts } from "../utils/index.js";

const router = new Hono();

router.get("/", async (c) => {
  try {
    const title = "Home";
    const { req, res } = c;
    const isHtmx = req.header("HX-Request") === "true";
    const products = await getProducts(req.param());
    const productsGrid = await buildProducts(products.products);
    const page = buildPage("src/views/home.ejs", { title, content: productsGrid });
    return c.html(page);
  } catch (error) {}
});

export { router };
