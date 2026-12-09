import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.dyic.kr",
  // /renewal/ 은 리뉴얼 디자인 시안이라 사이트맵에서 뺀다 (페이지에도 noindex 지정)
  integrations: [sitemap({ filter: (page) => !page.includes("/renewal/") })],
});
