import { defineConfig, presetUno, transformerVariantGroup } from 'unocss';

export default defineConfig({
  presets: [presetUno()],
  transformers: [transformerVariantGroup()],
  theme: {
    colors: {
      frame: '#080808',
      cream: '#EFEBD6',
      'cream-light': '#F6F3E4',
      gold: '#E3CE83',
      'gold-deep': '#D5BC69',
      ink: '#111111',
      terracotta: '#C65D3B',
      'muted-teal': '#3C7A75',
    },
    fontFamily: {
      display: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      sans: "'Inter', system-ui, sans-serif",
      mono: "'JetBrains Mono', monospace",
    },
  },
});
