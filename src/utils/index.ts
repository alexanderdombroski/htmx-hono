import ejs from "ejs";
import { Product } from "../model/types";

export async function buildPage(
  page: string,
  props: { title: string; content: string },
) {
  const html = ejs.renderFile(page, props);
  return html;
}

export async function buildProducts(products: Product[]) {
  const html = ejs.renderFile("src/views/partials/products-grid.ejs", {
    products,
  });
  return html;
}
