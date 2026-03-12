import { Hono } from "hono";
import { getProducts } from "../model/products.js";
import { buildPage, buildProducts } from "../utils/index.js";

const router = new Hono();

router.get("/", async (c) => {
  const title = "Home";
  const page = "src/views/home.ejs";
  try {
    const { req, res } = c;
    const isHtmx = req.header("HX-Request") === "true";
    const products = await getProducts(req.param());
    const productsGrid = await buildProducts(products.products);
    const pageHTML = buildPage(page, { title, content: productsGrid });
    return c.html(pageHTML);
  } catch (error) {
    const pageHTML = await buildPage(page, {
      title,
      content: (error as Error).message,
    });
    return c.html(pageHTML);
  }
});

export { router };
