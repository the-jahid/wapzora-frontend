# Wapzora logo

The [SVG](../public/brand/wapzora-mark.svg) is the source for the WZ monogram. A rounded teal Z (`#007573`) wraps around an emerald W (`#00A663`). The gaps between the letters are transparent so the mark works on light and dark backgrounds.

The shared [BrandMark component](../src/components/brand/BrandMark.tsx) displays the SVG next to the Wapzora name. The share images of blog posts and tools ([coverImage.tsx](../src/app/coverImage.tsx)) use the [transparent PNG](../public/brand/wapzora-mark.png) and are drawn at build time in Geist, from the files in `src/assets/fonts`. The [social preview](../public/landing/whatsapp-ai-chatbot.jpg) is a 1200 × 630 capture of the landing hero, with the logo and name in place of the logo tile and no header or buttons. Take it again if the hero changes.

## Icon exports

Center the mark on each square canvas. Keep the extra space around the maskable icon so home screens can crop it safely.

| File | Canvas in pixels | Mark width in pixels | Background |
| --- | ---: | ---: | --- |
| `public/brand/wapzora-mark.png` | 512 | 512 | Transparent |
| `src/app/favicon.ico` | 16, 32, 48, 64 | Full width | Transparent |
| `public/brand/icon-192.png` | 192 | 180 | Transparent |
| `public/brand/icon-512.png` and `src/app/icon.png` | 512 | 480 | Transparent |
| `src/app/apple-icon.png` | 180 | 136 | White |
| `public/brand/icon-maskable-512.png` | 512 | 320 | White |

## Concept prompt

The built-in image generator produced the concept. The SVG redraw uses wider gaps to keep the letters distinct at small sizes.

> Use case: logo-brand
> One clean, original monogram on white for Wapzora, showing a rounded Z wrapped around a W. The bold emerald W is centered INSIDE the larger deep teal Z. Draw the outer Z like one flowing, thick, softly rounded ribbon. Its upper stroke curls over the W from the left, rounds the upper right corner, passes diagonally behind the W as if woven together, rounds the lower left corner and curves under the W to the right. Give the top and bottom arms of Z gentle arcs around the W and round caps. Make both letters read instantly, using crisp narrow white separation between the W and the Z at the crossing. Aim for a compact, nearly circular outer silhouette, a single interlocked WZ emblem. The W has a pair of soft rounded valleys. The Z itself is the enclosure. No letters next to each other, no extra swoosh, no ring, no planet, no type outside the monogram. Two solid flat colors. Sophisticated minimal vector logo, confident geometric curves, uniform line weights, generous clear space. No mockup, no shadows, no gradients, no texture, no glow. Present just one symbol centered on a square pure white field.
