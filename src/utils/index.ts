import ejs from "ejs";
import { Product } from "../model/types";

export async function buildPage(
  page: string,
  props: { title: string; content: string } & Record<string,string>,
) {
  const html = ejs.renderFile(page, props);
  return html;
}

export async function buildProducts(products: Product[], total: number, skip = 0, limit = 30) {
  const html = ejs.renderFile("src/views/partials/products-grid.ejs", {
    products, skip, limit, total
  });
  return html;
}
