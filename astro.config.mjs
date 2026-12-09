import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.dyic.kr",
  // 카탈로그는 별도 페이지 없이 PDF 다운로드로 제공한다. 예전 주소는 PDF로 보낸다
  redirects: { "/catalog": "/catalog.pdf" },
  // /renewal/(디자인 시안)과 /p/(제품 짧은 주소, 이동용)는 사이트맵에서 뺀다
  integrations: [sitemap({ filter: (page) => !page.includes("/renewal/") && !page.includes("/p/") })],
});
