# Arquitetura — Hard Metal Serralheria

## Stack
- Vite + React 19 + Tailwind CSS 4 (site estático, sem servidor/banco).
- Framer Motion para animações de entrada e slideshow.
- Lucide React para ícones; ícone WhatsApp em SVG inline.
- Imagens em WebP otimizadas em `client/public/images/` (480/960/1600 px).
- Conteúdo e helpers de contato centralizados em `client/src/lib/site.ts`.
- Componentes em `client/src/components/site/` (Hero, Sections, Gallery, Contact, icons).
- Página única em `client/src/pages/Home.tsx`; rota `/` e `/404`.
- Publicação: `pnpm build:static` → `dist/public`.

## Design
Estilo escolhido: **industrial brutalista moderno** (dark steel + verde-lima da marca).

- **Design Movement**: Modernismo industrial — oficina de serralheria contemporânea.
- **Core Principles**: contraste forte (preto aço + verde-lima), cortes diagonais de chapas,
  fotos reais como protagonistas, conversão sempre à vista (WhatsApp).
- **Color Philosophy**: fundo grafite-aço transmite peso e confiança; o verde-lima é a cor da
  marca (logo) e marca ações; laranja-faísca usado só como brilho sutil de solda.
- **Layout Paradigm**: faixas full-width com painéis recortados (clip-path), grade assimétrica
  de serviços, mosaico em colunas na galeria — evita centralização genérica.
- **Signature Elements**: faixa "hazard" lima/preto, marcas de rebite nas bordas, contador "+26".
- **Interaction Philosophy**: tudo leva ao contato; CTAs respondem com elevação e glow.
- **Animation**: reveal suave (y 28px → 0, 0.6s), Ken Burns lento no hero, marquee de confiança,
  hover scale 1.05 nas fotos; respeita prefers-reduced-motion.
- **Typography System**: Barlow Condensed 700 em caixa alta (títulos, industrial), Manrope
  para corpo; eyebrow com tracking largo em lima.
- **Brand Essence**: serralheria de Porto Alegre, há 26+ anos, que entrega design arrojado com
  acabamento impecável. Personalidade: robusta, precisa, confiável.
- **Brand Voice**: direto, técnico e próximo. Ex.: "Conte sua ideia. A gente fabrica." /
  "Orçamento rápido e sem compromisso".
- **Wordmark & Logo**: logo original da empresa em chip branco (mantém legibilidade).
- **Signature Brand Color**: Lima Hard Metal `#B7D32E`.
