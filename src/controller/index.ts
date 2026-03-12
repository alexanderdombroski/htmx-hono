import { Hono } from "hono";
import { getProduct, getProducts } from "../model/products.js";
import { buildPage, buildProducts } from "../utils/index.js";

const router = new Hono();

router.get("/", async (c) => {
  const title = "Home";
  const page = "src/views/home.ejs";
  const { req, res } = c;
  const skip = req.query("skip") ?? 0;
  const limit = req.query("limit") ?? 30;
  const props = { skip, limit, title };

  try {
    const isHtmx = req.header("HX-Request") === "true";
    const products = await getProducts({ skip, limit });
    const productsGrid = await buildProducts(
      "src/views/partials/products-grid.ejs",
      products.products,
      products.total,
      skip,
      limit,
    );
    if (isHtmx) {
      return c.html(productsGrid);
    } else {
      const pageHTML = buildPage(page, { content: productsGrid, ...props });
      return c.html(pageHTML);
    }
  } catch (error) {
    const pageHTML = await buildPage(page, {
      title,
      content: (error as Error).message,
    });
    return c.html(pageHTML);
  }
});

router.get("/products/:id", async (c) => {
  const id = c.req.param("id");
  return c.json(await getProduct(id));
});

export { router };
