import { spanish, translate, type Language } from "../i18n/translations";

const english = new Map(Object.entries(spanish).map(([en, es]) => [es, en]));

const originals = new WeakMap<Node, { source: string; rendered: string }>();
const attributes = new WeakMap<Element, Map<string, { source: string; rendered: string }>>();
const attributeNames = ["placeholder", "aria-label", "title", "alt", "data-idle-label", "data-loading-label", "content"];
let observer: MutationObserver;

function language(): Language { return document.documentElement.lang === "es" ? "es" : "en"; }

function render() {
  observer?.disconnect();
  const lang = language();
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest("script, style, pre, [data-language-control]")) continue;
    const current = node.textContent || "";
    const previous = originals.get(node);
    const source = previous?.rendered === current ? previous.source : (english.get(current.trim()) || current);
    const translated = translate(source, lang);
    const rendered = translated === source ? source : source.replace(source.trim(), translated);
    if (current !== rendered) node.textContent = rendered;
    originals.set(node, { source, rendered });
  }
  document.querySelectorAll("[placeholder], [aria-label], [title], [alt], [data-idle-label], [data-loading-label], meta[content]").forEach((element) => {
    const saved = attributes.get(element) || new Map();
    for (const name of attributeNames) {
      const current = element.getAttribute(name);
      if (current === null) continue;
      const previous = saved.get(name);
      const source = previous?.rendered === current ? previous.source : current;
      const rendered = translate(source, lang);
      if (current !== rendered) element.setAttribute(name, rendered);
      saved.set(name, { source, rendered });
    }
    attributes.set(element, saved);
  });
  document.querySelectorAll<HTMLButtonElement>("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === lang));
  });
  observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true });
}

observer = new MutationObserver(render);
document.querySelectorAll<HTMLButtonElement>("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    document.documentElement.lang = button.dataset.language!;
    try { localStorage.setItem("portfolio-language", button.dataset.language!); } catch { /* Storage may be disabled. */ }
    render();
    document.dispatchEvent(new CustomEvent("languagechange"));
  });
});
render();
