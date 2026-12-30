// 리뉴얼 샘플의 제품 팝업 + 견적 바구니.
// - 팝업이 열리면 주소가 ?p=101 로 바뀐다 → 링크 공유·카탈로그 QR이 바로 그 제품을 연다.
// - 견적 바구니는 이 브라우저(localStorage)에만 저장되고, 카카오톡·이메일로 보낸다(입력 폼 없음).

interface Mat { key: string; label: string; full: string }
interface Dwg { src: string; label?: string }
interface ImgInfo { label?: string; mat?: string }
interface ClientPart {
  no: string; line: string; lineName: string; cat: string; name: string; altName: string; desc: string;
  images: string[]; imageInfo?: ImgInfo[]; drawings?: Dwg[]; materials?: Mat[]; specs: [string, string][]; diagram?: number; page: number; related?: string[];
}
type Text = Record<"mailHeader" | "mailSubject" | "mailTail" | "unit" | "remove" | "copied" | "copyFail" | "partNo" | "material" | "photoOther" | "crumb" | "photo" | "drawing" | "diagramLink" | "page" | "added", string>;
interface ClientData { lang: string; parts: ClientPart[]; kakaoUrl: string; email: string; diagramUrl: string; productsUrl: string; text: Text }
const fill = (tpl: string, v: Record<string, string | number>) => tpl.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
interface BasketItem { no: string; name: string; qty: number }

const KEY_BASE = "dy-renewal-basket";
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector(sel) as T | null;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text = "") {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text) node.textContent = text;
  return node;
}

let KEY = KEY_BASE;
function loadBasket(): BasketItem[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
function saveBasket(items: BasketItem[]) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* 저장 불가 환경은 무시 */ }
}

export function initRenewal() {
  const dataEl = document.getElementById("rn-data");
  if (!dataEl) return;
  const data: ClientData = JSON.parse(dataEl.textContent || "{}");
  const T = data.text;
  // 견적 바구니는 언어별로 따로 저장 (품명이 화면 언어로 남도록)
  KEY = data.lang === "en" ? `${KEY_BASE}-en` : KEY_BASE;
  const byNo = new Map(data.parts.map((p) => [p.no, p]));

  const dlg = $<HTMLDialogElement>("[data-part-dlg]")!;
  const basketDlg = $<HTMLDialogElement>("[data-basket-dlg]")!;
  let cur: ClientPart | null = null;
  let mat = ""; // 고른 재질 (재질 선택이 없는 제품은 빈 값)
  let qty = 1;
  // 갤러리: 사진 / 외관도 전환
  let galMode: "photo" | "dwg" = "photo";
  let photoIdx = 0;
  let dwgIdx = 0;
  let basket = loadBasket();

  // ---------- 견적 바구니 ----------
  function basketText() {
    return [T.mailHeader, ...basket.map((b) => `${b.no} ${b.name} × ${b.qty}${T.unit}`)].join("\n");
  }
  function renderBasket() {
    const total = basket.reduce((s, b) => s + b.qty, 0);
    document.querySelectorAll("[data-basket-count]").forEach((n) => (n.textContent = String(total)));
    const list = $("[data-basket-list]")!;
    list.replaceChildren();
    for (const b of basket) {
      const li = el("li");
      li.append(el("span", { class: "badge", "data-line": b.no[0] }, b.no), el("span", { class: "nm" }, b.name), el("span", { class: "mono" }, `× ${b.qty}`));
      const rm = el("button", { type: "button", class: "icon-btn", "aria-label": `${T.remove} ${b.no}` }, "✕");
      rm.addEventListener("click", () => { basket = basket.filter((x) => x !== b); saveBasket(basket); renderBasket(); });
      li.append(rm);
      list.append(li);
    }
    $("[data-basket-empty]")!.hidden = basket.length > 0;
    $("[data-basket-foot]")!.hidden = basket.length === 0;
    const subject = encodeURIComponent(T.mailSubject);
    $<HTMLAnchorElement>("[data-send-mail]")!.href = `mailto:${data.email}?subject=${subject}&body=${encodeURIComponent(basketText() + "\n\n" + T.mailTail)}`;
  }
  document.querySelectorAll("[data-basket-open]").forEach((b) => b.addEventListener("click", () => { renderBasket(); basketDlg.showModal(); }));
  $("[data-basket-close]")!.addEventListener("click", () => basketDlg.close());
  $("[data-send-kakao]")!.addEventListener("click", async () => {
    const msg = $("[data-basket-msg]")!;
    try { await navigator.clipboard.writeText(basketText()); msg.textContent = T.copied; }
    catch { msg.textContent = T.copyFail; }
    window.open(data.kakaoUrl, "_blank", "noopener");
  });

  // ---------- 제품 팝업 ----------
  function setUrl(no: string | null) {
    const u = new URL(location.href);
    if (no) u.searchParams.set("p", no); else u.searchParams.delete("p");
    history.replaceState(null, "", u);
  }

  const matOf = (key?: string) => cur?.materials?.find((m) => m.key === key);
  /** 사진 설명: 구경 + 재질 (예: 65A (2½") SUS) */
  const photoName = (d?: ImgInfo) => [d?.label, matOf(d?.mat)?.label].filter(Boolean).join(" ");

  /** 현재 모드(사진/외관도)의 i번째 이미지를 크게 보여준다 */
  function showImage(i: number) {
    if (!cur) return;
    const main = $<HTMLImageElement>("[data-dlg-img]", dlg)!;
    const gal = $(".dlg-gal", dlg)!;
    gal.dataset.galMode = galMode;
    dlg.querySelectorAll("[data-gal-btn]").forEach((b) => b.setAttribute("aria-pressed", String((b as HTMLElement).dataset.galBtn === galMode)));
    const bar = $("[data-dwg-bar]", dlg)!;
    if (galMode === "dwg" && cur.drawings?.length) {
      dwgIdx = i;
      const d = cur.drawings[i];
      main.src = d.src;
      main.alt = `${cur.name} ${T.drawing}${d.label ? " · " + d.label : ""}`;
      bar.hidden = false;
      $("[data-dwg-label]", dlg)!.textContent = [T.drawing, d.label].filter(Boolean).join(" · ");
      $<HTMLAnchorElement>("[data-dwg-open]", dlg)!.href = d.src;
    } else {
      photoIdx = i;
      main.src = cur.images[i];
      const info = photoName(cur.imageInfo?.[i]);
      main.alt = info ? `${cur.name} · ${info}` : cur.name;
      bar.hidden = true;
    }
    dlg.querySelectorAll("[data-dlg-thumbs] button").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    renderPhotoNote();
  }

  /** 모드에 맞는 썸네일 줄을 다시 그린다 */
  function renderThumbs() {
    if (!cur) return;
    const thumbs = $("[data-dlg-thumbs]", dlg)!;
    thumbs.replaceChildren();
    const dwg = galMode === "dwg";
    const list = dwg ? (cur.drawings || []).map((d) => d.src) : cur.images;
    if (list.length > 1) list.forEach((src, i) => {
      const name = dwg ? cur!.drawings![i].label : photoName(cur!.imageInfo?.[i]);
      const b = el("button", { type: "button", "aria-label": `${dwg ? T.drawing : T.photo} ${name || i + 1}` });
      b.append(el("img", { src, alt: "" }));
      if (name) b.append(el("span", { class: "tl" }, name));
      b.addEventListener("click", () => {
        showImage(i);
        // 다른 재질의 사진을 고르면 재질 선택도 따라간다
        const m = dwg ? undefined : cur!.imageInfo?.[i]?.mat;
        if (m && m !== mat) { mat = m; renderMaterial(); }
      });
      thumbs.append(b);
    });
    thumbs.classList.toggle("labeled", dwg || !!cur.imageInfo);
  }

  function setGalMode(m: "photo" | "dwg") {
    galMode = m;
    renderThumbs();
    showImage(m === "dwg" ? dwgIdx : photoIdx);
  }
  dlg.querySelectorAll<HTMLElement>("[data-gal-btn]").forEach((b) => b.addEventListener("click", () => setGalMode(b.dataset.galBtn as "photo" | "dwg")));

  /** 고른 재질을 버튼·사양표·사진 안내에 반영한다 */
  function renderMaterial() {
    if (!cur) return;
    dlg.querySelectorAll<HTMLElement>("[data-dlg-opts] button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mat === mat)));
    const spec = $("[data-dlg-spec]", dlg)!;
    spec.replaceChildren();
    const full = matOf(mat)?.full;
    const rows: [string, string][] = [[T.partNo, cur.no], ...cur.specs.map(([k, v]) => [k, full && k === T.material ? full : v] as [string, string])];
    for (const [k, v] of rows) { const d = el("div"); d.append(el("dt", {}, k), el("dd", {}, v)); spec.append(d); }
    renderPhotoNote();
  }

  /** 고른 재질의 사진이 없으면 지금 보이는 사진이 무엇인지 알린다 */
  function renderPhotoNote() {
    const shown = matOf(cur?.imageInfo?.[photoIdx]?.mat);
    const note = $("[data-photo-note]", dlg)!;
    note.hidden = galMode === "dwg" || !shown || shown.key === mat;
    if (!note.hidden) note.textContent = fill(T.photoOther, { label: shown!.label, want: matOf(mat)?.label ?? "" });
  }

  function pickMaterial(key: string) {
    mat = key;
    const i = cur?.imageInfo?.findIndex((d) => d.mat === key) ?? -1;
    if (i >= 0) photoIdx = i;
    if (galMode === "photo") showImage(photoIdx);
    renderMaterial();
  }

  function openPart(no: string) {
    const p = byNo.get(no);
    if (!p) return;
    cur = p;
    // 대표 사진의 재질을 기본으로 고른다
    mat = p.materials ? (p.imageInfo?.[0]?.mat ?? p.materials[0].key) : "";
    qty = 1;
    $("[data-qty-val]", dlg)!.textContent = "1";
    $("[data-toast]", dlg)!.hidden = true;
    $("[data-dlg-crumb]", dlg)!.textContent = `${T.crumb} › ${p.lineName} › ${p.cat}`;
    $("[data-dlg-badge]", dlg)!.setAttribute("data-line", p.line);
    $("[data-dlg-badge]", dlg)!.textContent = p.no;
    $("[data-dlg-url]", dlg)!.textContent = `dyic.kr/p/${p.no}`;
    $("[data-dlg-line]", dlg)!.textContent = p.lineName;
    $("[data-dlg-name]", dlg)!.textContent = p.name;
    $("[data-dlg-en]", dlg)!.textContent = p.altName;
    $("[data-dlg-desc]", dlg)!.textContent = p.desc;
    $<HTMLImageElement>("[data-dlg-img]", dlg)!.alt = p.name;

    const nd = p.drawings?.length ?? 0;
    $("[data-gal-tabs]", dlg)!.hidden = nd === 0;
    $("[data-dwg-count]", dlg)!.textContent = nd > 1 ? String(nd) : "";
    galMode = "photo"; photoIdx = 0; dwgIdx = 0;
    renderThumbs();
    showImage(photoIdx);

    const optsWrap = $("[data-dlg-opts-wrap]", dlg)!;
    const opts = $("[data-dlg-opts]", dlg)!;
    opts.replaceChildren();
    optsWrap.hidden = !p.materials;
    for (const m of p.materials || []) {
      const b = el("button", { type: "button", "data-mat": m.key }, m.label);
      b.addEventListener("click", () => pickMaterial(m.key));
      opts.append(b);
    }
    renderMaterial();

    const chips = $("[data-dlg-chips]", dlg)!;
    chips.replaceChildren();
    if (p.diagram) chips.append(el("a", { href: `${data.diagramUrl}?d=${p.line === "3" ? "tank" : "vacuum"}&n=${p.diagram}` }, fill(T.diagramLink, { line: p.lineName, n: p.diagram })));
    chips.append(el("span", {}, fill(T.page, { p: p.page })));

    const rel = $("[data-dlg-related]", dlg)!;
    rel.replaceChildren();
    const relParts = (p.related || []).map((n) => byNo.get(n)).filter(Boolean) as ClientPart[];
    $("[data-dlg-related-wrap]", dlg)!.hidden = relParts.length === 0;
    for (const r of relParts) {
      const b = el("button", { type: "button" });
      b.append(el("img", { src: r.images[0], alt: "" }), el("span", { class: "badge", "data-line": r.line }, r.no), document.createTextNode(r.name));
      b.addEventListener("click", () => openPart(r.no));
      rel.append(b);
    }

    setUrl(p.no);
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  dlg.querySelectorAll<HTMLButtonElement>("[data-qty]").forEach((b) => b.addEventListener("click", () => {
    qty = Math.max(1, qty + Number(b.dataset.qty));
    $("[data-qty-val]", dlg)!.textContent = String(qty);
  }));
  $("[data-add]", dlg)!.addEventListener("click", () => {
    if (!cur) return;
    const { no } = cur;
    const m = matOf(mat);
    const name = m ? `${cur.name} [${m.label}]` : cur.name;
    // 같은 번호라도 재질이 다르면 따로 담는다
    const hit = basket.find((b) => b.no === no && b.name === name);
    if (hit) hit.qty += qty; else basket.push({ no, name, qty });
    saveBasket(basket);
    renderBasket();
    const t = $("[data-toast]", dlg)!;
    t.textContent = fill(T.added, { no, name, qty });
    t.hidden = false;
  });
  $("[data-dlg-close]", dlg)!.addEventListener("click", () => dlg.close());
  dlg.addEventListener("close", () => setUrl(null));
  // 배경(바깥) 클릭으로 닫기
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  basketDlg.addEventListener("click", (e) => { if (e.target === basketDlg) basketDlg.close(); });

  // 페이지 안의 [data-open-part] 버튼
  document.addEventListener("click", (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>("[data-open-part]");
    if (t) { e.preventDefault(); openPart(t.dataset.openPart!); }
  });

  renderBasket();
  const initial = new URL(location.href).searchParams.get("p");
  if (initial) openPart(initial);

  // 다른 스크립트(배관도)에서 쓸 수 있게
  (window as unknown as { dyOpenPart: (no: string) => void }).dyOpenPart = openPart;
}
