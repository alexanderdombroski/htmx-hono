import ejs from "ejs";
import { Product } from "../model/types";

export async function buildPage(
  page: string,
  props: { title: string; content: string } & Record<string, string | number>,
) {
  const html = ejs.renderFile(page, props);
  return html;
}

export async function buildProducts(
  file: string,
  products: Product[],
  total: number,
  skip: string | number = 0,
  limit: string | number = 30,
) {
  const html = ejs.renderFile(file, {
    products,
    skip: Number(skip),
    limit: Number(limit),
    total: Number(total),
  });
  return html;
}
