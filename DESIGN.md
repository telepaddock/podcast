# Design

## Thesis
A F1 timing screen that turns into a comic strip. The page reads like the live timing tower: dark, dense, numbered, with one colour that means something. That colour is the purple of the fastest lap (the sector marker that tells a fan who set the best time). The comic panels sit on paper, so the illustrations are the brightest objects on the page. The category default it refuses: the green-and-gold "broadcast" palette and the cream-and-serif editorial look.

## Colour
Chosen from the content, not from the category:
- Night #0e0c14 and night-2 #1a1724: the ground of the show. The show is watched and heard in the evening, on a phone or a TV in a dim room, so a dark ground suits the scene.
- Fastest-lap deep #4b1fa8: hero and closing field. Paper text on it is 9.4:1.
- Lilac #c9b6ff: the one action colour and the accent on night. Night text on lilac is 12:1.
- Paper #f1ede4 and ink #15121f: the comic panels and the reading ground of episode pages.
- Signal #ff5a36: used once, as the marker behind "não confirmada", because an unconfirmed claim is a warning.
- Muted text: #b3aec4 on night (8:1), #4f4a5e on paper (8:1).

Colour strategy: committed. Night and violet cover most of the page; paper appears in two sections and inside the artwork frames. No green, no gold, no yellow.

## Type
- Saira Extra Condensed 600 to 800: headings (uppercase), timing numbers, the statement. Taken from timing-tower lettering.
- Archivo 400 to 700: body, buttons, labels. Body 17px, 1.6, measure 65 to 75ch.

## Shape and depth
Square corners everywhere (0 radius). Panels use a 3px border. No shadows: depth is made by the paper/night change and by the comic frame. No side-stripe borders, no eyebrows above headings, no section numbers except the rundown, where position is the information.

## Motion
- Load: the hero headline lines rise 14px with opacity (480 ms, staggered 80 ms), then the lilac sector bar under the headline scales in once (500 ms, transform).
- Scroll: `[data-reveal]` blocks rise 20px and fade in as they enter the viewport, using CSS view timelines where supported. Without support, content is static and visible. Nothing is hidden by default.
- Hover: buttons and platform tiles shift a few pixels and change colour; arrows nudge 3px (150 to 200 ms).
- Only transform and opacity. Nothing loops.
- prefers-reduced-motion: all animations and transitions removed; colour changes stay instant.

## Components
- Header: night bar with a 1px rule; mobile menu toggle below 960px.
- Hero: violet field; headline in paper; lilac primary button, outlined secondary; the comic panel in a paper frame with a night lower third.
- Rundown: timing-tower rows (position, topic), 1px dividers.
- Cast cards: night-2, image on top, name in display face.
- Platform tile: night-2 tile, paper icon plate, lilac border on hover.
- Statement: paper ground, signal marker on "não confirmada".
- Closing: violet field, lilac button, banner panel, link columns.
- Episode page: paper ground; title in display face; speaker tags in violet with paper text; vote box in violet.

## Accessibility
Lilac focus ring (3px, 3px offset) on every ground. Skip link. Touch targets 44px or more. Alt text unchanged from the original copy. Colours chosen to pass 4.5:1 for all body text.
