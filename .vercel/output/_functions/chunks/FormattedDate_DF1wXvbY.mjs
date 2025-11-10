import { e as createAstro, c as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate } from './astro/server_DeEm2x4A.mjs';
import 'clsx';

const $$Astro = createAstro("https://example.com");
const $$FormattedDate = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$FormattedDate;
  const { date } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<time${addAttribute(date.toISOString(), "datetime")}> ${date.toLocaleDateString("en-us", {
    year: "numeric",
    month: "short",
    day: "numeric"
  })} </time>`;
}, "D:/louyvblog/src/components/FormattedDate.astro", void 0);

export { $$FormattedDate as $ };
