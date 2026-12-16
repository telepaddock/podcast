# Design

## Thesis
A live F1 broadcast graphic that is also a comic strip. Pitch green is the ground of the show, golden yellow is the broadcast accent (lower thirds, the one action per view), and chalk paper is where people read transcripts. The comic comes from ink-bordered panels and a speech-balloon rhythm; the broadcast comes from the gold lower-third wipe that plays once on the hero.

## Colour (green and gold lead)
- Pitch #0c3322: hero, platforms band, header. Text on it: chalk #f5f1e0 (contrast above 12:1), muted #b5d7c0.
- Grass #1f7a4c: small rundown numbers and label text on chalk.
- Gold #f4b81c: primary buttons, gold ground for the sources and closing sections, focus rings on pitch. Ink #0c1f16 on gold (above 10:1).
- Gold-hi #ffd54a: hover of gold buttons, lower-third text on ink.
- Chalk #f5f1e0 and chalk-2 #e9e3c8: reading ground and panels.
- Ink #0c1f16: borders (3px comic frames), body text on chalk. Muted chalk text #3d5a4a is above 7:1.
Colour strategy: committed. Green and gold cover most of the page; no other hues except the artwork and platform logos.

## Type
- Big Shoulders Display 700 to 900: headlines (uppercase), lower thirds, the statement. Tracking -0.01em, line-height 1.02.
- Figtree 400 to 800: body, buttons, labels. Body 17px, 1.6.
Both load from Google Fonts. The old Hanken Grotesk is retired.

## Shape and depth
Panels use a 3px ink border and 6px radius, not soft shadows and not offset shadows. Platform tiles and FAQ items use 2px full borders. No side-stripe borders, no eyebrows above headings, no section numbers except the episode rundown, where the order carries information.

## Motion
One authored moment: on the hero, the headline rises line by line (560 ms), the panel image fades in, and the gold lower third wipes across once (620 ms, transform scaleX), then its name fades in. Everything else is supporting: sections reveal on scroll (opacity and translateY 16px, 520 ms, one curve cubic-bezier(0.16, 1, 0.3, 1)); the statement's gold marker wipes in once; hovers move only children (arrow nudge, icon lift 3px, artwork scale 1.03); nav and link underlines scale in (260 to 300 ms). Nothing loops, nothing moves text on infinite repeat. Scripted reveal has a three-second fail-safe so content is never left hidden. prefers-reduced-motion keeps opacity and colour changes at 160 to 200 ms and removes every transform.

## Components
- Header: sticky pitch bar with a gold rule; mobile menu toggle below 960px.
- Hero: two-column (desktop), stacked (mobile). Gold primary button, outlined secondary.
- Panel: comic frame used for all photos and quadros.
- Platform tile: chalk icon plate, name and note; gold border on hover.
- Closing: gold field, pitch button, banner art, four link columns.
- Episode page (shared system.css): chalk ground, title in Big Shoulders, gold vote card, speaker tags in pitch with gold text.

## Accessibility
Gold focus ring (3px, 3px offset). Skip link. All touch targets 44px or more. Alt text is unchanged from the original copy.
