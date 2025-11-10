// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

export default defineConfig({
  site: 'https://louoii.github.io/myblog/',
  base: '/myblog/',
  output: 'static',          // 静态输出
  adapter: undefined,        // 不使用 SSR 适配器
  integrations: [mdx(), sitemap(), vue()],
});



