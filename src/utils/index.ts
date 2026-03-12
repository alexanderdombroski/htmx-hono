import ejs from "ejs";

export function buildPage(
  page: string,
  props: { title: string; content: string },
) {
  const html = ejs.renderFile(page, props);
  return html;
}
