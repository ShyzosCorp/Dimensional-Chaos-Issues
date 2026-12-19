import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { site, base } from './site.config.mjs';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Dimensional Chaos',
      description: 'Beginner-friendly player guides for the Dimensional Chaos mod and OneBlock modpack, up to date for 1.1.7.1.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        fr: { label: 'Français', lang: 'fr' },
        'zh-cn': { label: '简体中文', lang: 'zh-CN' },
      },
      favicon: '/favicon.png',
      logo: { src: './src/assets/mark.png', replacesTitle: false },
      customCss: [
        '@fontsource-variable/outfit/wght.css',
        '@fontsource/pixelify-sans/500.css',
        '@fontsource/pixelify-sans/700.css',
        './src/styles/custom.css',
      ],
      components: {
        PageTitle: './src/components/PageTitle.astro',
        Footer: './src/components/Footer.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      social: [{ icon: 'github', label: 'GitHub Issues', href: 'https://github.com/ShyzosCorp/Dimensional-Chaos-Issues/issues' }],
      sidebar: [
        {
          label: 'Start here',
          translations: { fr: 'Pour commencer', 'zh-CN': '从这里开始' },
          items: [
            { label: 'Overview', translations: { fr: 'Accueil', 'zh-CN': '概览' }, slug: '' },
            { label: 'Your first hour', translations: { fr: 'Ta première heure', 'zh-CN': '第一个小时' }, slug: 'getting-started' },
            { label: 'Installation', translations: { fr: 'Installation', 'zh-CN': '安装' }, slug: 'installation' },
          ],
        },
        {
          label: 'Your island',
          translations: { fr: 'Ton île', 'zh-CN': '你的岛屿' },
          items: [
            { label: 'OneBlock progression', translations: { fr: 'Progression du OneBlock', 'zh-CN': 'OneBlock 进度' }, slug: 'oneblock-progression' },
            { label: 'Island expansion', translations: { fr: "Agrandir l'île", 'zh-CN': '岛屿扩展' }, slug: 'island-expansion' },
          ],
        },
        {
          label: 'Expeditions',
          translations: { fr: 'Expéditions', 'zh-CN': '远征' },
          items: [
            { label: 'Dimensional expeditions', translations: { fr: 'Expéditions dimensionnelles', 'zh-CN': '维度远征' }, slug: 'dimensional-expeditions' },
            { label: 'Fracture escape', translations: { fr: "S'échapper par la fracture", 'zh-CN': '裂隙逃脱' }, slug: 'fracture-escape', badge: { text: 'SOS', variant: 'danger' } },
            { label: 'Death and graves', translations: { fr: 'Mort et tombes', 'zh-CN': '死亡与坟墓' }, slug: 'death-and-graves' },
          ],
        },
        {
          label: 'Playing together',
          translations: { fr: 'Jouer ensemble', 'zh-CN': '一起游玩' },
          items: [
            { label: 'Teams and multiplayer', translations: { fr: 'Équipes et multijoueur', 'zh-CN': '队伍与多人游戏' }, slug: 'multiplayer' },
            { label: 'Hub and rewards', translations: { fr: 'Hub et récompenses', 'zh-CN': '大厅与奖励' }, slug: 'hub-and-rewards' },
          ],
        },
        {
          label: 'Help',
          translations: { fr: 'Aide', 'zh-CN': '帮助' },
          items: [
            { label: 'FAQ', translations: { fr: 'FAQ', 'zh-CN': '常见问答' }, slug: 'faq' },
            { label: 'Commands', translations: { fr: 'Commandes', 'zh-CN': '命令' }, slug: 'commands' },
            { label: 'Troubleshooting', translations: { fr: 'Dépannage', 'zh-CN': '故障排除' }, slug: 'troubleshooting' },
          ],
        },
      ],
      head: [{ tag: 'meta', attrs: { name: 'theme-color', content: '#0a0614' } }],
    }),
  ],
});
