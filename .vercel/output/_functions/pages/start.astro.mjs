import { c as createComponent, m as maybeRenderHead, g as renderScript, b as renderTemplate } from '../chunks/astro/server_DeEm2x4A.mjs';
import 'clsx';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Start = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="en" data-astro-cid-6vq2egjc> <link rel="stylesheet" href="/src/styles/global.css"><meta charset="UTF-8"><title>Start Page</title> ${maybeRenderHead()}<body data-astro-cid-6vq2egjc> <h1 data-astro-cid-6vq2egjc>点击任意位置继续</h1> ${renderScript($$result, "D:/louyvblog/src/pages/start.astro?astro&type=script&index=0&lang.ts")} </body> </html>`;
}, "D:/louyvblog/src/pages/start.astro", void 0);

const $$file = "D:/louyvblog/src/pages/start.astro";
const $$url = "/start";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Start,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
