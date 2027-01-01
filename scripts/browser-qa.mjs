import { spawn } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { legacyRoutes, routes as routeMetadata } from "./routes.mjs";

const root = resolve(import.meta.dirname, "..");
const qaUrl = new URL(process.env.QA_URL || "http://127.0.0.1:4173");
const baseUrl = qaUrl.href.replace(/\/$/, "");
const deploymentBasePath = qaUrl.pathname.replace(/\/$/, "");
const expectedSiteUrl = (process.env.SITE_URL || "https://apurvbkt.github.io/A-MTechSolution").replace(/\/$/, "");
const enforceLoaderTiming = qaUrl.hostname === "127.0.0.1" || qaUrl.hostname === "localhost";
const edgeCandidates = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/microsoft-edge",
  "/usr/bin/google-chrome"
].filter(Boolean);
const { existsSync } = await import("node:fs");
const edgePath = edgeCandidates.find(existsSync);
if (!edgePath) throw new Error("No supported Edge or Chrome executable was found. Set EDGE_PATH to run rendered QA.");

const routes = routeMetadata.map(([route]) => route);

const builtHomeHtml = await readFile(resolve(root, "dist", "index.html"), "utf8");
const builtAboutHtml = await readFile(resolve(root, "dist", "about", "index.html"), "utf8");
const builtWebsiteServiceHtml = await readFile(resolve(root, "dist", "services", "website-development", "index.html"), "utf8");
const builtAppJs = await readFile(resolve(root, "dist", "src", "app.js"), "utf8");
const builtSitemapText = await readFile(resolve(root, "dist", "sitemap.txt"), "utf8");
const founderLinkedInUrl = "https://www.linkedin.com/in/apurva-bhakat-a01911213/";
const staticSeo = {
  homeTitle: builtHomeHtml.includes("Websites, Apps &amp; Custom Software in Jamshedpur | A&amp;M Tech Solutions"),
  canonical: builtHomeHtml.includes(`<link rel="canonical" href="${expectedSiteUrl}/" />`),
  crawlableHeading: builtHomeHtml.includes('<h1 class="hero-title"') && builtHomeHtml.includes("Software that works"),
  crawlableServices: builtHomeHtml.includes("Website Development") && builtHomeHtml.includes("Custom Software & Automation"),
  noScriptFallback: builtHomeHtml.includes("<noscript><style>.site-loader{display:none!important}</style></noscript>"),
  twitterCard: builtHomeHtml.includes('<meta name="twitter:card" content="summary_large_image" />'),
  favicon: builtHomeHtml.includes('<link rel="icon" href="/amtech-favicon-dark-192.png" type="image/png" sizes="192x192" />') && builtHomeHtml.includes('<link rel="apple-touch-icon" href="/amtech-logo-dark-512.png" />'),
  performanceHints: builtHomeHtml.includes('<link rel="preload" href="/fonts/instrument-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin />') && builtHomeHtml.includes('<link rel="modulepreload" href="/src/content.js"') && builtHomeHtml.includes('<script src="/vendor/gsap.min.js" defer></script>') && builtHomeHtml.includes('<script src="/vendor/ScrollTrigger.min.js" defer></script>'),
  socialImage: builtHomeHtml.includes(`<meta property="og:image" content="${expectedSiteUrl}/social-card.png" />`) && builtHomeHtml.includes('<meta property="og:image:width" content="1200" />') && builtHomeHtml.includes('<meta property="og:image:height" content="630" />') && builtHomeHtml.includes(`<meta name="twitter:image" content="${expectedSiteUrl}/social-card.png" />`),
  organizationSchema: builtHomeHtml.includes('"@type":"Organization"') && builtHomeHtml.includes('"name":"A&M Tech Solutions"') && builtHomeHtml.includes('"alternateName":["A&M Tech","A&M Tech Solutions India"]') && builtHomeHtml.includes('"name":"Jamshedpur"'),
  websiteSchema: builtHomeHtml.includes('"@type":"WebSite"') && builtHomeHtml.includes('"name":"A&M Tech Solutions"') && builtHomeHtml.includes('"alternateName":"A&M Tech"') && !builtHomeHtml.includes('"alternateName":["A&M Tech Solutions India","amteches.in"]'),
  serviceSchema: builtWebsiteServiceHtml.includes('"@type":"Service"'),
  aboutIdentity: builtAppJs.includes("independent India-based studio") && builtAppJs.includes("not affiliated with similarly named businesses"),
  founderCredit: builtHomeHtml.includes('class="hero-founder"') && builtAboutHtml.includes('id="founder-name"') && [builtHomeHtml, builtAboutHtml].every(html => {
    const structuredData = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    const organization = structuredData && JSON.parse(structuredData[1])["@graph"].find(item => item["@type"] === "Organization");
    return html.includes(`class="founder-profile-link" href="${founderLinkedInUrl}"`) && organization?.founder?.["@type"] === "Person" && organization.founder.name === "Apurva Bhakat" && organization.founder.sameAs?.includes(founderLinkedInUrl);
  }),
  textSitemap: builtSitemapText.split(/\r?\n/).filter(Boolean).length === routes.length && builtSitemapText.startsWith(`${expectedSiteUrl}/`)
};
if (Object.values(staticSeo).some(value => value !== true)) throw new Error(`Generated SEO metadata failed QA: ${JSON.stringify(staticSeo)}`);

function urlForRoute(route) {
  return `${baseUrl}${route}`;
}

function expectedPathForRoute(route) {
  return `${deploymentBasePath}${route}`.replace(/\/{2,}/g, "/") || "/";
}

const routeResults = await Promise.all(routes.map(async (route) => {
  const response = await fetch(urlForRoute(route));
  return { route, ok: response.ok, status: response.status };
}));
const failedRoutes = routeResults.filter((item) => !item.ok);
if (failedRoutes.length) throw new Error(`Route checks failed: ${JSON.stringify(failedRoutes)}`);
for (const [from, to] of Object.entries(legacyRoutes)) {
  const response = await fetch(urlForRoute(from), { redirect: "manual" });
  const destination = new URL(response.headers.get("location") || "/", response.url);
  if (response.status !== 301 || destination.pathname !== expectedPathForRoute(to)) {
    throw new Error(`Legacy project route ${from} did not permanently redirect to ${to}.`);
  }
}

const userDataDir = await mkdtemp(resolve(tmpdir(), "am-edge-"));
const artifacts = resolve(root, "qa-artifacts");
await mkdir(artifacts, { recursive: true });
const port = 9324 + Math.floor(Math.random() * 400);
const browser = spawn(edgePath, ["--headless", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--user-data-dir=${userDataDir}`, "about:blank"], { stdio: "ignore", windowsHide: true });

function delay(ms) { return new Promise((accept) => setTimeout(accept, ms)); }

let pages;
for (let attempt = 0; attempt < 30; attempt += 1) {
  try { pages = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) => response.json()); if (pages.length) break; } catch { /* browser is starting */ }
  await delay(100);
}
if (!pages?.length) throw new Error("Could not connect to the browser debugging endpoint.");
const pageTarget = pages.find((page) => page.type === "page" && page.url.startsWith("about:")) || pages.find((page) => page.type === "page");
if (!pageTarget) throw new Error(`Could not find a browser page target: ${JSON.stringify(pages.map(({ type, url }) => ({ type, url })))}`);

const socket = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((accept, reject) => { socket.addEventListener("open", accept, { once: true }); socket.addEventListener("error", reject, { once: true }); });
let messageId = 0;
const pending = new Map();
const browserErrors = [];
const networkFailures = [];
const requestUrls = new Map();
const loaderDurations = [];
socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) { const { accept, reject } = pending.get(message.id); pending.delete(message.id); message.error ? reject(new Error(message.error.message)) : accept(message.result); }
  if (message.method === "Runtime.exceptionThrown") browserErrors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text || "Uncaught browser exception");
  if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") browserErrors.push("Console error");
  if (message.method === "Network.requestWillBeSent") requestUrls.set(message.params.requestId, message.params.request.url);
  if (message.method === "Network.responseReceived") {
    const { response } = message.params;
    if (response.url.startsWith(baseUrl) && response.status >= 400) networkFailures.push(`${response.status} ${response.url}`);
  }
  if (message.method === "Network.loadingFailed") {
    const url = requestUrls.get(message.params.requestId) || "unknown request";
    if (!message.params.canceled && url.startsWith(baseUrl)) networkFailures.push(`${message.params.errorText}: ${url}`);
  }
});

function cdp(method, params = {}) {
  const id = ++messageId;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((accept, reject) => pending.set(id, { accept, reject }));
}

async function evaluate(expression) {
  const result = await cdp("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text || "Browser evaluation failed");
  return result.result.value;
}

async function navigate(path, width, height) {
  const expectedPath = expectedPathForRoute(path);
  await cdp("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 700, screenWidth: width, screenHeight: height });
  await cdp("Page.navigate", { url: urlForRoute(path) });
  let ready = false;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    ready = await evaluate(`location.pathname === ${JSON.stringify(expectedPath)} && document.readyState === "complete" && Boolean(document.querySelector("#app > *"))`);
    if (ready) break;
    await delay(100);
  }
  if (!ready) {
    const state = await evaluate(`({ href: location.href, title: document.title, ready: document.readyState, appLength: document.querySelector("#app")?.innerHTML.length || 0 })`);
    throw new Error(`Browser page did not become ready: ${JSON.stringify(state)}; errors: ${browserErrors.join(", ")}`);
  }
  await delay(120);
  const loaderState = await evaluate(`(() => { const loader = document.querySelector("#site-loader"); return { present: Boolean(loader), visible: Boolean(loader && !loader.classList.contains("is-hidden")) }; })()`);
  if (!loaderState.present) throw new Error("The global site loader is missing.");
  if (!loaderState.visible) throw new Error("The global site loader was not visible during page startup.");
  if (path === "/" && (width === 390 || width === 1440)) {
    const loaderShot = await cdp("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
    await writeFile(resolve(artifacts, width === 390 ? "loader-mobile.png" : "loader-desktop.png"), Buffer.from(loaderShot.data, "base64"));
  }
  let loaderFinished = false;
  for (let attempt = 0; attempt < 30; attempt += 1) {
    loaderFinished = await evaluate(`document.querySelector("#site-loader")?.classList.contains("is-hidden") === true`);
    if (loaderFinished) break;
    await delay(100);
  }
  if (!loaderFinished) throw new Error("The global site loader did not finish and release the page.");
  const loaderElapsed = await evaluate(`performance.now()`);
  if (path === "/") {
    loaderDurations.push({ width, milliseconds: Math.round(loaderElapsed) });
    if (enforceLoaderTiming && (loaderElapsed < 750 || loaderElapsed > 1800)) throw new Error(`Loader duration was outside the intended startup window: ${Math.round(loaderElapsed)}ms at ${width}px.`);
  }
  await delay(100);
}

try {
  await cdp("Page.enable");
  await cdp("Runtime.enable");
  await cdp("Network.enable");
  await navigate("/", 390, 844);
  const consentInitial = await evaluate(`({ analyticsId: window.AM_SITE_CONFIG?.analyticsId, panelVisible: document.querySelector("[data-cookie-consent]")?.hidden === false, analyticsScript: Boolean(document.querySelector("#am-google-analytics")) })`);
  if (consentInitial.analyticsId !== "G-XR1LG3SVB8" || !consentInitial.panelVisible || consentInitial.analyticsScript) throw new Error(`Analytics consent did not initialise privately: ${JSON.stringify(consentInitial)}`);
  await evaluate(`document.querySelector("[data-consent-reject]")?.click()`);
  await delay(300);
  const consentRejected = await evaluate(`({ choice: localStorage.getItem("am-analytics-consent-v1"), panelHidden: document.querySelector("[data-cookie-consent]")?.hidden === true, analyticsScript: Boolean(document.querySelector("#am-google-analytics")), settingsControl: Boolean(document.querySelector("[data-cookie-settings]")) })`);
  if (consentRejected.choice !== "declined" || !consentRejected.panelHidden || consentRejected.analyticsScript || !consentRejected.settingsControl) throw new Error(`Analytics rejection did not remain private: ${JSON.stringify(consentRejected)}`);
  const mobile = await evaluate(`(() => ({
    width: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    title: document.title,
    heading: document.querySelector("h1")?.textContent.trim(),
    menuVisible: getComputedStyle(document.querySelector(".menu-toggle")).display !== "none",
    blankLinks: [...document.querySelectorAll("a")].filter(a => !a.getAttribute("href") || a.getAttribute("href") === "#").length
  }))()`);
  if (mobile.scrollWidth > mobile.width) throw new Error(`Mobile overflow: viewport ${mobile.width}px, document ${mobile.scrollWidth}px.`);
  if (!mobile.menuVisible) throw new Error("Mobile menu control is not visible at 390px.");
  if (mobile.blankLinks) throw new Error(`${mobile.blankLinks} empty or placeholder links found.`);
  const menu = await evaluate(`(() => { const button = document.querySelector(".menu-toggle"); button.click(); return { expanded: button.getAttribute("aria-expanded"), open: document.querySelector("#primary-navigation").classList.contains("open") }; })()`);
  if (menu.expanded !== "true" || !menu.open) throw new Error("Mobile menu did not open correctly.");
  const mobileManifesto = await evaluate(`(() => { const lines = [...document.querySelectorAll(".manifesto-text-line")]; const trigger = window.ScrollTrigger?.getById("manifesto-mobile-lines"); const app = document.querySelector("#app"); const cue = document.querySelector(".manifesto-scroll-cue"); return { lines: lines.length, initialOpacity: Math.max(...lines.map(line => Number(getComputedStyle(line).opacity))), cueVisible: cue && getComputedStyle(cue).display !== "none" && Number(getComputedStyle(cue).opacity) > 0.9, trigger: Boolean(trigger), pinned: Boolean(trigger?.pin), desktopOrbit: Boolean(window.ScrollTrigger?.getById("manifesto-orbit")), runtimeReady: app?.dataset.runtimeReady === "true", prerendered: app?.hasAttribute("data-prerendered") }; })()`);
  if (mobileManifesto.lines !== 5 || mobileManifesto.initialOpacity > 0.01 || !mobileManifesto.cueVisible || !mobileManifesto.trigger || !mobileManifesto.pinned || mobileManifesto.desktopOrbit || !mobileManifesto.runtimeReady || mobileManifesto.prerendered) throw new Error(`Mobile manifesto pinned line reveal failed QA: ${JSON.stringify(mobileManifesto)}`);
  await evaluate(`(() => { document.querySelector(".menu-toggle")?.click(); const trigger = window.ScrollTrigger?.getById("manifesto-mobile-lines"); scrollTo(0, trigger.start + (trigger.end - trigger.start) * 0.42); })()`);
  await delay(500);
  const mobileManifestoMid = await evaluate(`(() => { const lines = [...document.querySelectorAll(".manifesto-text-line")]; const state = (line) => { const style = getComputedStyle(line); return { opacity: Number(style.opacity), y: new DOMMatrix(style.transform).m42 }; }; return { first: state(lines[0]), last: state(lines.at(-1)) }; })()`);
  if (mobileManifestoMid.first.opacity < 0.9 || Math.abs(mobileManifestoMid.first.y) > 3 || mobileManifestoMid.last.opacity > 0.35 || mobileManifestoMid.last.y < 15) throw new Error(`Mobile manifesto did not reveal line by line: ${JSON.stringify(mobileManifestoMid)}`);
  await evaluate(`(() => { const trigger = window.ScrollTrigger?.getById("manifesto-mobile-lines"); scrollTo(0, trigger.end + 2); })()`);
  await delay(500);
  const mobileManifestoComplete = await evaluate(`(() => { const lines = [...document.querySelectorAll(".manifesto-text-line")]; return { settled: lines.every(line => { const style = getComputedStyle(line); return Number(style.opacity) > 0.99 && Math.abs(new DOMMatrix(style.transform).m42) < 2; }), cueOpacity: Number(getComputedStyle(document.querySelector(".manifesto-scroll-cue")).opacity), scrollY }; })()`);
  if (!mobileManifestoComplete.settled || mobileManifestoComplete.cueOpacity > 0.05) throw new Error(`Mobile manifesto did not settle before release: ${JSON.stringify(mobileManifestoComplete)}`);
  await evaluate(`(() => { scrollTo(0, 0); document.querySelector(".menu-toggle")?.click(); })()`);
  const mobileShot = await cdp("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
  await writeFile(resolve(artifacts, "home-mobile.png"), Buffer.from(mobileShot.data, "base64"));

  await navigate("/", 1440, 1000);
  await delay(1500);
  const desktop = await evaluate(`(() => {
    const heroLines = [...document.querySelectorAll(".hero-title-line-inner")];
    const lineSettled = heroLines.every(line => { const matrix = new DOMMatrix(getComputedStyle(line).transform); return Math.abs(matrix.m42) < 1; });
    const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(script => { try { const value = JSON.parse(script.textContent); return value["@graph"] || [value]; } catch { return []; } });
    const expectedBase = ${JSON.stringify(deploymentBasePath)};
    return {
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      title: document.title,
      menuHidden: getComputedStyle(document.querySelector(".menu-toggle")).display === "none",
      instrumentFont: document.fonts.check('16px "Instrument Sans"'),
      monoFont: document.fonts.check('12px "IBM Plex Mono"'),
      premiumStage: Boolean(document.querySelector("[data-hero-art]")),
      premiumCards: document.querySelectorAll(".premium-card").length,
      premiumImageLoaded: document.querySelector(".premium-screen img")?.naturalWidth > 0,
      featuredProject: document.querySelector(".project-grid-home .project-card h3")?.textContent.trim(),
      footerLinks: [...document.querySelectorAll(".footer-socials a")].map(anchor => anchor.href),
      backToTop: Boolean(document.querySelector("[data-back-to-top]")),
      nativeScrollbarWidth: innerWidth - document.documentElement.clientWidth,
      customScroller: Boolean(document.querySelector("#scroll-indicator")),
      heroLines: heroLines.length,
      heroSettled: lineSettled,
      heroSupportOpacity: Number(getComputedStyle(document.querySelector("[data-hero-support]")).opacity),
      localPresence: document.querySelector(".local-presence")?.textContent.includes("Jamshedpur") === true,
      footerLocation: document.querySelector(".footer-location")?.textContent.includes("Jharkhand") === true,
      twitterCard: document.querySelector('meta[name="twitter:card"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      organizationSchema: schemas.some(item => item["@type"] === "Organization" && item.name === "A&M Tech Solutions" && item.alternateName?.includes("A&M Tech Solutions India") && !item.alternateName?.includes("amteches.in") && item.areaServed?.some(place => place.name === "Jamshedpur")),
      indiaIdentity: document.body.textContent.includes("independent website development") && document.body.textContent.includes("Jamshedpur, Jharkhand, India"),
      websiteSchema: schemas.some(item => item["@type"] === "WebSite" && item.name === "A&M Tech Solutions" && item.alternateName === "A&M Tech"),
      basePathLinksValid: [...document.querySelectorAll("a[data-link]")].every(anchor => { const url = new URL(anchor.href); return url.origin !== location.origin || !expectedBase || url.pathname === expectedBase || url.pathname.startsWith(expectedBase + "/"); })
    };
  })()`);
  if (desktop.scrollWidth > desktop.width) throw new Error(`Desktop overflow: viewport ${desktop.width}px, document ${desktop.scrollWidth}px.`);
  if (!desktop.menuHidden) throw new Error("Desktop navigation did not replace the mobile control.");
  if (!desktop.instrumentFont || !desktop.monoFont || !desktop.premiumStage || desktop.premiumCards !== 2 || !desktop.premiumImageLoaded || desktop.featuredProject !== "Custom Inventory System" || !desktop.backToTop || desktop.nativeScrollbarWidth !== 0 || !desktop.customScroller || desktop.heroLines !== 3 || !desktop.heroSettled || desktop.heroSupportOpacity < 0.99) throw new Error(`Premium visual system failed QA: ${JSON.stringify(desktop)}`);
  const expectedFooterLinks = ["https://www.linkedin.com/services/page/80008a349764997a14/", "https://www.instagram.com/amteches.in/"];
  if (desktop.footerLinks.length !== expectedFooterLinks.length || !expectedFooterLinks.every(url => desktop.footerLinks.includes(url))) throw new Error(`Footer social links failed QA: ${JSON.stringify(desktop.footerLinks)}`);
  if (desktop.title !== "Websites, Apps & Custom Software in Jamshedpur | A&M Tech Solutions" || !desktop.localPresence || !desktop.footerLocation || !desktop.indiaIdentity || desktop.twitterCard !== "summary_large_image" || !desktop.basePathLinksValid) throw new Error(`Local SEO system failed QA: ${JSON.stringify(desktop)}`);
  const desktopShot = await cdp("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
  await writeFile(resolve(artifacts, "home-desktop.png"), Buffer.from(desktopShot.data, "base64"));
  const smoothScrollRuntime = await evaluate(`({ plugin: Boolean(window.ScrollToPlugin), enabled: document.documentElement.classList.contains("gsap-smooth-scroll"), y: scrollY })`);
  if (!smoothScrollRuntime.plugin || !smoothScrollRuntime.enabled) throw new Error(`GSAP smooth scrolling did not initialise: ${JSON.stringify(smoothScrollRuntime)}`);
  await cdp("Input.dispatchMouseEvent", { type: "mouseWheel", x: 720, y: 500, deltaX: 0, deltaY: 700 });
  await delay(90);
  const smoothScrollMid = await evaluate(`scrollY`);
  const customScrollerActive = await evaluate(`document.querySelector("#scroll-indicator")?.classList.contains("is-active") === true`);
  if (!customScrollerActive) throw new Error("The custom scroll indicator did not appear while scrolling.");
  await delay(1000);
  const smoothScrollEnd = await evaluate(`scrollY`);
  if (smoothScrollMid < 20 || smoothScrollEnd < smoothScrollMid + 100 || smoothScrollEnd > 900) throw new Error(`GSAP wheel smoothing failed: ${JSON.stringify({ smoothScrollMid, smoothScrollEnd })}`);
  await delay(800);
  const customScrollerIdle = await evaluate(`document.querySelector("#scroll-indicator")?.classList.contains("is-active") === false`);
  if (!customScrollerIdle) throw new Error("The custom scroll indicator did not hide after scrolling stopped.");
  const headerAfterDown = await evaluate(`document.querySelector(".site-header")?.classList.contains("is-hidden") === true`);
  if (!headerAfterDown) throw new Error("The navigation did not hide while scrolling down.");
  await cdp("Input.dispatchMouseEvent", { type: "mouseWheel", x: 720, y: 500, deltaX: 0, deltaY: -360 });
  await delay(700);
  const headerAfterUp = await evaluate(`document.querySelector(".site-header")?.classList.contains("is-hidden") === false`);
  if (!headerAfterUp) throw new Error("The navigation did not return while scrolling up.");
  await evaluate(`(() => { scrollTo(0, 0); window.ScrollTrigger?.refresh(); window.ScrollTrigger?.update(); })()`);
  await delay(650);
  const manifestoInitial = await evaluate(`(() => { const items = [...document.querySelectorAll(".manifesto-char")]; const state = (item) => { const style = getComputedStyle(item); const matrix = new DOMMatrix(style.transform); return { opacity: Number(style.opacity), x: matrix.m41, y: matrix.m42, scale: Math.hypot(matrix.m11, matrix.m12) }; }; return { gsap: Boolean(window.gsap && window.ScrollTrigger), triggers: window.ScrollTrigger?.getAll().length || 0, characters: items.length, first: state(items[0]), last: state(items.at(-1)), scrollY }; })()`);
  if (!manifestoInitial.gsap || manifestoInitial.characters < 70 || manifestoInitial.first.opacity > 0.05 || manifestoInitial.last.opacity > 0.05 || manifestoInitial.first.scale < 1.5 || Math.hypot(manifestoInitial.first.x, manifestoInitial.first.y) < 30) throw new Error(`GSAP manifesto orbit did not initialise: ${JSON.stringify(manifestoInitial)}`);
  await evaluate(`(() => { const trigger = window.ScrollTrigger?.getById("manifesto-orbit"); if (!trigger) throw new Error("Manifesto orbit trigger missing"); scrollTo(0, trigger.start + (trigger.end - trigger.start) * 0.48); })()`);
  await delay(650);
  const manifestoMid = await evaluate(`(() => { const items = [...document.querySelectorAll(".manifesto-char")]; const state = (item) => { const style = getComputedStyle(item); const matrix = new DOMMatrix(style.transform); return { opacity: Number(style.opacity), distance: Math.hypot(matrix.m41, matrix.m42), scale: Math.hypot(matrix.m11, matrix.m12) }; }; return { first: state(items[0]), last: state(items.at(-1)) }; })()`);
  if (manifestoMid.first.opacity < 0.95 || manifestoMid.first.distance > 4 || manifestoMid.first.scale > 1.06 || manifestoMid.last.opacity > 0.5) throw new Error(`GSAP manifesto did not orbit progressively: ${JSON.stringify(manifestoMid)}`);
  const darkScroller = await evaluate(`({ onDark: document.querySelector("#scroll-indicator")?.classList.contains("on-dark"), thumbColor: getComputedStyle(document.querySelector(".scroll-indicator-thumb")).backgroundColor })`);
  if (!darkScroller.onDark || darkScroller.thumbColor !== "rgb(250, 250, 246)") throw new Error(`The custom scroller did not switch for the dark section: ${JSON.stringify(darkScroller)}`);
  await evaluate(`(() => { const trigger = window.ScrollTrigger?.getById("manifesto-orbit"); if (!trigger) throw new Error("Manifesto orbit trigger missing"); scrollTo(0, trigger.end + 2); })()`);
  await delay(650);
  const manifestoComplete = await evaluate(`(() => { const items = [...document.querySelectorAll(".manifesto-char")]; const state = (item) => { const style = getComputedStyle(item); const matrix = new DOMMatrix(style.transform); return { opacity: Number(style.opacity), distance: Math.hypot(matrix.m41, matrix.m42), scale: Math.hypot(matrix.m11, matrix.m12) }; }; return { first: state(items[0]), last: state(items.at(-1)) }; })()`);
  if (manifestoComplete.first.opacity < 0.99 || manifestoComplete.last.opacity < 0.99 || manifestoComplete.last.distance > 2 || Math.abs(manifestoComplete.last.scale - 1) > 0.03) throw new Error(`GSAP manifesto orbit did not settle with scroll: ${JSON.stringify(manifestoComplete)}`);
  await evaluate(`(() => { scrollTo(0, document.documentElement.scrollHeight); document.querySelector("[data-back-to-top]")?.click(); })()`);
  await delay(1000);
  const backToTopResult = await evaluate(`({ y: scrollY, focused: document.activeElement?.classList.contains("brand") })`);
  if (backToTopResult.y > 2 || !backToTopResult.focused) throw new Error(`Back-to-top control failed QA: ${JSON.stringify(backToTopResult)}`);
  const routeTransitionStarted = await evaluate(`(() => { const link = [...document.querySelectorAll("[data-link]")].find(a => new URL(a.href).pathname.endsWith("/services/")); link?.click(); return document.querySelector("#route-curtain")?.classList.contains("is-active") === true; })()`);
  if (!routeTransitionStarted) throw new Error("The internal route curtain did not start.");
  await delay(380);
  const routeTransitionPage = await evaluate(`({ path: location.pathname, heading: document.querySelector("h1")?.textContent.trim(), startingPoints: document.querySelectorAll(".service-path").length, services: document.querySelectorAll(".service-row").length, overflow: document.documentElement.scrollWidth > innerWidth })`);
  if (!routeTransitionPage.path.endsWith("/services/") || routeTransitionPage.heading !== "The right digital move starts with the work." || routeTransitionPage.startingPoints !== 4 || routeTransitionPage.services !== 8 || routeTransitionPage.overflow) throw new Error(`Route transition did not commit the refined services destination: ${JSON.stringify(routeTransitionPage)}`);
  await delay(450);
  const routeTransitionFinished = await evaluate(`document.querySelector("#route-curtain")?.classList.contains("is-active") === false`);
  if (!routeTransitionFinished) throw new Error("The internal route curtain did not finish.");

  await navigate("/contact/", 390, 844);
  const contact = await evaluate(`(async () => {
    const form = document.querySelector("#project-form");
    const endpoint = window.AM_SITE_CONFIG?.contactEndpoint;
    const originalFetch = window.fetch;
    window.fetch = async (url, options) => String(url) === endpoint
      ? new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "Content-Type": "application/json" } })
      : originalFetch(url, options);
    form.elements.name.value = "Test User";
    form.elements.email.value = "test@example.com";
    form.elements.service.value = "website-development";
    form.elements.description.value = "This is a browser QA inquiry that is long enough for validation.";
    form.elements.formStartedAt.value = String(Date.now() - 5000);
    form.requestSubmit();
    await new Promise(resolve => setTimeout(resolve, 150));
    window.fetch = originalFetch;
    return {
      endpoint,
      phoneHrefs: [...document.querySelectorAll('.contact-status a[href^="tel:"]')].map(link => link.href),
      supportFooterHref: document.querySelector('.site-footer a[href="tel:+918051191568"]')?.href,
      whatsappHref: document.querySelector('.contact-status a[href^="https://wa.me/"]')?.href,
      emailHref: document.querySelector('.contact-status a[href^="mailto:"]')?.href,
      methodCount: document.querySelectorAll('.contact-method').length,
      status: document.querySelector("#form-status").textContent.trim(),
      success: document.querySelector("#form-status").classList.contains("success"),
      overflow: document.documentElement.scrollWidth > innerWidth
    };
  })()`);
  if (!contact.endpoint?.startsWith("https://formspree.io/f/") || contact.phoneHrefs.join(",") !== "tel:+917004375813,tel:+918051191568" || contact.supportFooterHref !== "tel:+918051191568" || contact.whatsappHref !== "https://wa.me/917004375813" || contact.emailHref !== "mailto:hello.amtechsolutions@outlook.com" || contact.methodCount !== 4 || !contact.success || !contact.status.includes("received")) throw new Error(`The configured contact form failed QA: ${JSON.stringify(contact)}`);
  if (contact.overflow) throw new Error("Contact page overflows at 390px.");

  await navigate("/services/crm-development/", 390, 844);
  const service = await evaluate(`({ title: document.title, heading: document.querySelector("h1")?.textContent.trim(), overflow: document.documentElement.scrollWidth > innerWidth, faqCount: document.querySelectorAll(".faq-item").length })`);
  if (service.heading !== "CRM Development" || service.faqCount < 3 || service.overflow) throw new Error(`CRM service route failed QA: ${JSON.stringify(service)}`);
  await navigate("/work/paytrack/", 390, 844);
  const project = await evaluate(`({ title: document.title, heading: document.querySelector("h1")?.textContent.trim(), overflow: document.documentElement.scrollWidth > innerWidth, highlights: document.querySelectorAll(".project-highlight").length, imageFailures: [...document.images].filter(image => image.complete && image.naturalWidth === 0).length, demoHref: [...document.querySelectorAll("a")].find(anchor => anchor.textContent.includes("Open Live Demo"))?.href, accessHref: [...document.querySelectorAll("a")].find(anchor => anchor.textContent.includes("Download / Access"))?.href })`);
  if (project.heading !== "PayTrack" || project.highlights < 3 || project.overflow || project.imageFailures || project.demoHref !== "https://paytrack.paytrack-apurv.workers.dev/" || !project.accessHref?.endsWith("/downloads/paytrack/")) throw new Error(`PayTrack project route failed QA: ${JSON.stringify(project)}`);
  const portfolioChecks = [
    ["/work/custom-inventory-system/", "Custom Inventory System", "/custom-inventory-workflow.svg", "Workflow illustration"],
    ["/work/buildestimate-ai/", "BuildEstimate AI", "/buildestimate-workspace.webp", "Prototype screen · sample data"],
    ["/work/hisab-kitab/", "Hisab Kitab", "/hisab-kitab-report.png", "Monthly PDF · sample data"]
  ];
  for (const [route, heading, asset, label] of portfolioChecks) {
    await navigate(route, 390, 844);
    for (let attempt = 0; attempt < 20; attempt += 1) {
      if (await evaluate(`document.querySelector(".project-detail-visual img")?.naturalWidth > 0`)) break;
      await delay(100);
    }
    const projectMedia = await evaluate(`(() => {
      const preview = document.querySelector(".project-detail-visual img");
      return { heading: document.querySelector("h1")?.textContent.trim(), source: preview?.src, loaded: preview?.naturalWidth > 0, label: document.querySelector(".project-art-image span")?.textContent.trim(), overflow: document.documentElement.scrollWidth > innerWidth };
    })()`);
    if (projectMedia.heading !== heading || !projectMedia.source?.endsWith(asset) || !projectMedia.loaded || projectMedia.label !== label || projectMedia.overflow) {
      throw new Error(`Project media failed on ${route}: ${JSON.stringify(projectMedia)}`);
    }
  }

  for (const [route, needsReview] of [
    ["/legal/privacy-policy/", false],
    ["/legal/cookie-policy/", false],
    ["/legal/terms-and-conditions/", true],
    ["/legal/refund-cancellation-policy/", true]
  ]) {
    await navigate(route, 390, 844);
    const policy = await evaluate(`(() => {
      const article = document.querySelector(".legal-layout article");
      return { sections: article?.querySelectorAll(".legal-section").length, needsReview: Boolean(article?.querySelector(".draft-banner")), mailto: article?.querySelector('a[href^="mailto:"]')?.href, overflow: document.documentElement.scrollWidth > innerWidth };
    })()`);
    if (!policy.sections || policy.needsReview !== needsReview || !policy.mailto || policy.overflow) {
      throw new Error(`Policy failed on ${route}: ${JSON.stringify(policy)}`);
    }
    if (route === "/legal/cookie-policy/") {
      const opened = await evaluate(`(() => {
        document.querySelector(".legal-actions [data-cookie-settings]")?.click();
        const panel = document.querySelector("[data-cookie-consent]");
        const open = panel?.hidden === false;
        panel?.querySelector("[data-consent-reject]")?.click();
        return open;
      })()`);
      if (!opened) throw new Error("The Cookie Policy settings button did not open the consent controls.");
    }
  }

  await navigate("/downloads/paytrack/", 390, 844);
  const access = await evaluate(`(async () => {
    const form = document.querySelector("#access-request-form");
    const endpoint = window.AM_SITE_CONFIG?.accessEndpoint || window.AM_SITE_CONFIG?.contactEndpoint;
    const originalFetch = window.fetch;
    window.fetch = async (url, options) => String(url) === endpoint
      ? new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "Content-Type": "application/json" } })
      : originalFetch(url, options);
    const forbiddenDownloads = [...document.querySelectorAll("a")].filter(anchor => anchor.hasAttribute("download") || /\\.(apk|exe|dmg|zip)(?:$|\\?)/i.test(anchor.href)).length;
    form.elements.name.value = "Demo User";
    form.elements.phone.value = "+91 98765 43210";
    form.elements.email.value = "demo@example.com";
    form.elements.interest.value = "Demo and download access";
    form.elements.consent.checked = true;
    form.elements.formStartedAt.value = String(Date.now() - 5000);
    form.requestSubmit();
    await new Promise(resolve => setTimeout(resolve, 150));
    window.fetch = originalFetch;
    return { endpoint, heading: document.querySelector("h1")?.textContent.trim(), forbiddenDownloads, status: document.querySelector("#access-form-status")?.textContent.trim(), success: document.querySelector("#access-form-status")?.classList.contains("success"), overflow: document.documentElement.scrollWidth > innerWidth };
  })()`);
  if (!access.endpoint?.startsWith("https://formspree.io/f/") || access.heading !== "PayTrack" || access.forbiddenDownloads || !access.success || !access.status?.includes("received") || access.overflow) throw new Error(`PayTrack access gate failed QA: ${JSON.stringify(access)}`);

  for (const [width, height] of [[390, 844], [1440, 1000]]) {
    for (const route of ["/", "/about/"]) {
      await navigate(route, width, height);
      const founder = await evaluate(`(() => {
        const profile = document.querySelector(".founder-profile-link");
        return { href: profile?.href, name: profile?.textContent.trim(), target: profile?.target, opensSecurely: profile?.relList.contains("noopener"), overflow: document.documentElement.scrollWidth > innerWidth };
      })()`);
      if (founder.href !== founderLinkedInUrl || founder.name !== "Apurva Bhakat" || founder.target !== "_blank" || !founder.opensSecurely || founder.overflow) throw new Error(`Founder profile link failed on ${route} at ${width}px: ${JSON.stringify(founder)}`);
    }
  }

  if (browserErrors.length) throw new Error(`Browser errors detected: ${browserErrors.join(", ")}`);
  if (networkFailures.length) throw new Error(`Network failures detected: ${networkFailures.join(", ")}`);

  console.log(JSON.stringify({ qaBaseUrl: baseUrl, deploymentBasePath: deploymentBasePath || "/", routes: routeResults.length, mobile, desktop, staticSeo, loaderVerified: true, loaderDurations, analyticsConsentVerified: true, premiumVisualVerified: true, localSeoVerified: true, smoothScrollVerified: true, mobileManifestoVerified: true, manifestoScrollVerified: true, routeTransitionVerified: true, contactStatusVerified: true, accessGateVerified: true, crmServiceVerified: true, projectRoutesVerified: 1 + portfolioChecks.length, browserErrors: 0, networkFailures: 0, screenshots: [resolve(artifacts, "loader-mobile.png"), resolve(artifacts, "loader-desktop.png"), resolve(artifacts, "home-mobile.png"), resolve(artifacts, "home-desktop.png")] }, null, 2));
} finally {
  socket.close();
  browser.kill();
  await delay(200);
  await rm(userDataDir, { recursive: true, force: true });
}
