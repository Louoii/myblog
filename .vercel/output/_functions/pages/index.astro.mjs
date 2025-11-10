import { c as createComponent, m as maybeRenderHead, g as renderScript, b as renderTemplate, r as renderComponent, d as addAttribute, a as renderHead } from '../chunks/astro/server_DeEm2x4A.mjs';
import { $ as $$BaseHead, a as $$Header, b as $$Footer } from '../chunks/Footer_CILPRoj7.mjs';
import { S as SITE_DESCRIPTION, a as SITE_TITLE } from '../chunks/consts_BUCA18RE.mjs';
import 'clsx';
/* empty css                                 */
import { g as getCollection } from '../chunks/_astro_content_Dz1EphfV.mjs';
import '../chunks/index_CYyG6us9.mjs';
import { $ as $$Image } from '../chunks/_astro_assets_DAhhNiRK.mjs';
import { $ as $$FormattedDate } from '../chunks/FormattedDate_DF1wXvbY.mjs';
export { renderers } from '../renderers.mjs';

const $$Base = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<audio id="bgm" src="/audio/backgroundmusic.ogg" loop preload="auto"></audio> ${renderScript($$result, "D:/louyvblog/src/layouts/Base.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/louyvblog/src/layouts/Base.astro", void 0);

const $$Aside = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "data-astro-cid-duqfclob": true })}${maybeRenderHead()}<div class="information" data-astro-cid-duqfclob> <img src="/src/assets/background.png" alt="头像" class="avatar" data-astro-cid-duqfclob> <a href="https://space.bilibili.com/1585405097?spm_id_from=333.1007.0.0" class="user-link" data-astro-cid-duqfclob>LouYu0-0</a> </div> <div class="chat-box" data-astro-cid-duqfclob> <img id="HiroImg" src="/src/assets/Hiro_default.png" alt="Hiro" data-astro-cid-duqfclob> <textarea id="input" placeholder="输入（Enter键入）" data-astro-cid-duqfclob></textarea> <button id="sendBtn" data-astro-cid-duqfclob></button> <div id="output" class="response" data-astro-cid-duqfclob> <span id="outputText" data-astro-cid-duqfclob>等待回答...</span> </div> </div> ${renderScript($$result, "D:/louyvblog/src/components/Aside.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/louyvblog/src/components/Aside.astro", void 0);

const $$Content = createComponent(async ($$result, $$props, $$slots) => {
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  return renderTemplate`${maybeRenderHead()}<div class="blog_list" data-astro-cid-kqty5qjk> ${posts.map((post) => renderTemplate`<a class="blog"${addAttribute(`/blog/${post.id}`, "href")} data-astro-cid-kqty5qjk> <div class="left-content" data-astro-cid-kqty5qjk> <h4 class="title" data-astro-cid-kqty5qjk>${post.data.title}</h4> <h5 class="description" data-astro-cid-kqty5qjk>${post.data.description}</h5> <p class="date" data-astro-cid-kqty5qjk> ${renderComponent($$result, "FormattedDate", $$FormattedDate, { "date": post.data.pubDate, "data-astro-cid-kqty5qjk": true })} </p> </div> <div class="right-content" data-astro-cid-kqty5qjk> ${post.data.heroImage && renderTemplate`${renderComponent($$result, "Image", $$Image, { "width": 600, "height": 300, "src": post.data.heroImage, "alt": "", "data-astro-cid-kqty5qjk": true })}`} </div> </a>`)} </div> `;
}, "D:/louyvblog/src/components/Content.astro", void 0);

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  (await getCollection("blog")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  return renderTemplate`<html lang="en" data-astro-cid-j7pv25f6> <head>${renderComponent($$result, "BaseHead", $$BaseHead, { "title": SITE_TITLE, "description": SITE_DESCRIPTION, "data-astro-cid-j7pv25f6": true })}${renderHead()}</head> <body data-astro-cid-j7pv25f6> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-j7pv25f6": true })} <span data-astro-cid-j7pv25f6> <div class="content-wrap" data-astro-cid-j7pv25f6> <div class="left" data-astro-cid-j7pv25f6> ${renderComponent($$result, "Aside", $$Aside, { "data-astro-cid-j7pv25f6": true })} </div> <div class="right" data-astro-cid-j7pv25f6> ${renderComponent($$result, "Content", $$Content, { "data-astro-cid-j7pv25f6": true })} </div> </div> </span> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-j7pv25f6": true })} </body></html>`;
}, "D:/louyvblog/src/pages/index.astro", void 0);

const $$file = "D:/louyvblog/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Index,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
