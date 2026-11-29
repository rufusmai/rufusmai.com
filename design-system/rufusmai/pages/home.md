# Page override: Home

Overrides `MASTER.md` for the landing page (`/de`, `/en`).

- **Hero:** the whole screen, edge to edge, a photo of Rufus (`src/components/hero/HeroPhoto.tsx`).
  This page deliberately departs from the brand book here: a photo under a dark veil with white text
  instead of the radial glow and dot grid, no header on top of it, and a pinned shrink (see Hero
  motion).
  - The text uses the full width (`4vw` side padding, no container). Name and serif line grow with the
    viewport: `clamp(2.75rem, min(9.4vw, 16svh), 11rem)` and `clamp(1.875rem, min(5.6vw, 10svh), 7rem)`.
  - On landscape screens from `sm` up, Rufus stands in the middle of the space right of the text; the
    photo is sized so the top of his head rises 2.5rem above the caption over the name at every
    width (the hero measures the text). Phones and portrait screens (tablets included) have no room
    beside the text: he stands centred, his head 3.75rem below the top, and the text starts just
    below his chest (`heroPhoto.chest`, where the lapels meet), so his head and chest stay free
    (`sm:landscape:` switches between them). On phones the text has as much room below it as at the
    sides (`max(1rem, 4vw)`).
  - Taller than the screen: the photo always ends at the bottom of the first screen (100svh). Where
    the text runs on below it (on phones, and on landscape screens too short for the text beside
    Rufus) the hero simply grows (see Hero motion for how it pins).
    Downwards the photo softens in the same three cuts as to the sides, each over 10% of the photo
    height, staggered by 5%: on phones and portrait screens from just above the top of the text, on
    short landscape screens from just below the jacket (`data-tall`, set by the inline script). Below
    the photo's bottom edge the softest cut runs on, mirrored, so the two meet without a seam.
  - Around the photo the landscape continues: an AI extension of the photo (OpenAI `gpt-image-2`,
    2 photo widths to the left, 1 to the right, half a photo height above) with the original laid back
    over it. It is sharp for 12% of the photo width past the photo's edges, then softens over 95% in
    three pre-blurred cuts (no CSS blur). On the right the photo's edge lies at or past the edge of
    most screens, so the softening only shows on very wide ones; there is no veil on that side. Past
    the extension the landscape beside the photo is mirrored outwards; above it the hero is filled
    with the sky colour.
  - Formats: the sharp cut (with Rufus) is a near-lossless WebP that `next/image` serves as AVIF,
    or WebP where AVIF isn't supported (about 135 KB at 1440×900 on a 2× screen). The blurred cuts
    are small WebPs served as they are (about 30 KB together). The original photo stays a JPEG.
  - Loading: nothing waits for the page's scripts (about 300 KB, seconds on a slow line). An inline
    script right after the hero's markup (`placeHeroPhoto.ts`) measures the text and places the photo
    before the first paint. That script only runs on a full page load, so after a client-side
    navigation or a hot reload the photo calls the same function when it mounts. The hero then builds up from what arrives first: a tiny blurred panorama
    inlined in the page (under 1 KB), the blurred cuts (Rufus as a soft silhouette), and the sharp
    photo, which fades in over them.
  - A veil of ink at 65% covers the whole height. It is at full strength up to where the landscape
    is at its softest (12% + 95% of the photo width left of the photo) and fades out from there
    until 60% of the photo width past the middle of the gap between the text and Rufus, so its faint
    last stretch reaches a little onto him. The fade is an S-curve without a bend at either end
    whose upper bend is a little longer than its lower one (smootherstep on `t^1.3`), so the veil
    stays dark longer behind the serif line and fades out over the gap before Rufus, about 15% at
    his left edge. On landscape screens this still leaves parts of the text over bright landscape
    below 4.5:1 and the end of the serif line below 3:1 (a trial).
    Stacked, the veil runs from just above the text to the bottom, over the softened photo, and keeps
    white text at 4.5:1 and the serif line at 3:1.
  - The eyebrow above the name is 18px on wider screens (16px on phones).
  - Text in white; the serif line in a light terracotta (`primary` mixed with white). Outline and ghost
    buttons turn white; the primary button stays `button`.
  - Under the name, the serif line finishes the sentence: "baut Software, mit der / Unternehmen
    wachsen." (EN "builds software that / helps businesses grow."), in two lines as broken in the
    copy (a line break in `home.hero.title`; phones may wrap further). Below it a short list in 24px (20px
    on phones): the two degrees, each with a graduation cap before it and the university's square
    logo right after the last word, and software engineering since 2016 (`profile.engineeringSince`) with a monitor and PC icon (`MonitorPc`) (Lucide
    icons at their regular weight, in full white).
    The years (2026, 2028, since 2016) are set in white at 60%; over the bright river "2028" comes to
    about 2.8:1. The logos (`src/assets/education`, from Wikimedia Commons, public domain) name the
    university in a tooltip on hover; it is no control (not focusable, not hoverable), and the full
    name is also the logo's alt text. Then the buttons, with no lead paragraph: "Projekte ansehen" (primary; glides to the
    projects, `#projects` on the selected client projects, the first section after About, like the
    scroll hint), "Login" (outline; the
    customer area at customer.rufusmai.com) and "Kontakt aufnehmen" (ghost, with a `MessagesSquare`
    icon; on phones with half the side padding, 14px, so it fits beside "Login"). The buttons are a size above `lg` on wider screens (56px high, 18px text, 20px
    icons) and sit 40px below the list.
- **Flight path:** a dotted terracotta path (`src/components/motion/FlightPath.tsx`) starts under the
  hero card, 70svh down the screen-high stretch of the hero that pins and shrinks at the bottom (the
  first screen, unless the hero runs on below it), and runs down the middle of the right
  margin; above the closing
  CTA band it turns in with a rounded corner and the Maikäfer lands on the band. The card covers the
  start at every scroll position, also while it grows back (lower down, the start peeked out and the
  beetle flashed up on its way home). From about 1700px wide the shrunk card covers the margin line,
  so the path starts on it and comes straight out below the card. On narrower wide screens (1280 to
  about 1700px) the margin lies beside the card: there the path starts 200px further in, comes out
  below the card and swings over into the margin in an S of two 100px bends, which fits in the gap
  above About (the card no longer shows a line running down beside it). Waypoints are
  `data-flight="x,y;x,y"` attributes (`x` as a fraction, `L`/`R` for the margin middle, `R~200` for
  the margin middle where the element covers it and 200px further in where it doesn't; the hero's
  markers span the shrunk card's width, `--card-side`). A sideways step under 48px is straightened
  out instead of rounded (it would show as a kink). The dots behind the beetle are drawn with a
  dash pattern that lists only the dots it has passed, not with an SVG mask: Safari renders a mask
  in software over the whole height of the page on every frame, which halved its frame rate (36
  instead of 72 fps while scrolling). The beetle has no `will-change`: as a layer of its own under
  the hero card it put the hero on a layer too, which Safari placed 1px off, with a light line
  along the top or bottom of the screen. Wide screens (≥1280px) only.
- **Hero motion:** word-by-word headline reveal, CTAs fade in after the headline, scroll hint pulses
  (on phones and portrait screens centred 24px below the buttons; on landscape screens at the bottom
  middle of the hero, hidden on screens under 760px tall). The entrance is CSS (`animate-hero-word`,
  `animate-hero-rise`), so it runs before the page's scripts have loaded. The scroll hint glides to
  the next section instead of jumping (1.2s, slow in and out), so the hero visibly shrinks on the
  way; a wheel, touch or key stops it, and under reduced motion it jumps. For the first 40svh of
  scrolling the hero stays pinned at the top and only shrinks into a rounded card (`radius-3xl`),
  leaving 80px above it for the header and 72px below (on phones, below `sm`, 72px above, 16px under
  the logo, and 16px below, so it shrinks less there); a clip path rounds the corners over the first
  30%. The browser runs the shrink as a CSS scroll-driven animation (`.hero-shrink` in globals.css,
  on the pinned stretch's view timeline `--hero-pin`), in step with the scroll and, for the scale,
  off the main thread (Safari 26.4+, Chrome); driven from script it only moved as often as the main
  thread got the scroll position, on iPhones about 10 times a second while the toolbar slides.
  Browsers without scroll-driven animations get the same from script. A hero
  taller than the screen (see Taller than the screen) with the text beside Rufus (short landscape
  screens) always pins at the top, so the text stays below the header: it shrinks over the first
  40svh into a card that runs on below the screen. With the text below his chest (phones, portrait
  screens) it pins differently by direction. On the way
  down the page first scrolls through the full hero, with no snapping, until its bottom reaches the
  bottom of the screen; there it pins and shrinks whole, into a card that runs on above the screen
  (its top under the header, nothing cut off). On the way back up the whole card comes down
  shrunk and only grows back once its top, with Rufus's head, sits below the header: there it pins
  at the top (`data-pin-top` on the hero) and grows over the first 40svh. At either side it shrinks
  around the same point of its bottom stretch, so pinned at the top it leaves a little more room
  above it (on a 402×714 iPhone 94px instead of 72px, as it comes down) and the page below stays
  where it is. So once the card has shrunk on the way down the switch to the top changes nothing on
  screen and comes at once, whatever moves the page: a finger, momentum or a tap on the status bar
  (an earlier version moved the page below and had to wait for the scroll to rest, which a flick
  followed by a tap on the status bar never gave it, so the card grew back pinned at the bottom).
  Back at the top of the page it switches back. With the text beside Rufus, always pinned at the top,
  a shrunk whole card is shorter than the shrunk stretch leaves room for, so the page below moves up
  by the rest (`--card-extra`, a negative bottom margin on the hero) and the gap stays the same. The header doesn't move: it sits in its place below the
  hero, which covers it at first and uncovers it as it shrinks. Once the hero has shrunk
  (`data-hero-passed` on the root element) or the header holds the keyboard focus (`:focus-visible`: a header link clicked with the mouse keeps the focus after the navigation and when the browser tab comes back, and must not count), the header is back
  on top and the page scrolls on under it. Until the page actually runs under it (`data-hero-under`,
  just past the end of the pinned stretch) the header stays bare: no border, no glass, full 80px height
  in the space above the card. Only then it takes the docked look of the other pages (border, glass,
  64px). This is the one place the site pins scroll. The full-screen hero is only for the first view
  of the site: after a client-side navigation to the home page (from another page or the language
  switcher) the page starts at the end of the pinned stretch, with the hero already shrunk. A full
  page load is told by the inline photo script, which only runs then. The hero never rests half shrunk: when scrolling
  stops inside the pinned stretch (140ms without scrolling, 400ms after wheel input, as a trackpad
  sends nothing while the fingers rest on it), the page glides on to the end it was heading for, the
  full hero going up and the card going down. It waits while a finger is on the screen. The glide is
  the browser's own smooth scroll, which any scrolling stops: driven from script frame by frame, it
  fought the scrolling Safari does on its own thread, and the hero flickered back and forth when
  scrolling slowly. Coming back up from the page, scrolling stops at the shrunk card (the end of
  the pinned stretch): a spinning wheel, a trackpad swipe's momentum or a held key end there, and
  only a new gesture (a wheel turn or swipe after a 250ms pause, a fresh key press) grows the hero
  back. On touch screens a snap point does it instead (`hero-snapping` on the root, while the card pins at the top with the text below Rufus's chest, so only on the way back up): the end of the pinned stretch, which a swipe may not pass (`scroll-snap-stop: always`), and the top of the page. The phone runs a swipe's momentum itself, and putting the page back after every step made the hero flicker. Not on iPhones and iPads, in any browser there (detected by `-webkit-touch-callout`): Safari's engine ignores `scroll-snap-stop` and lets every swipe on the page coast a fifth as far once it has a snap point, so there a swipe runs on into the hero, which the snap then opens. At the
  card the page freezes (`overflow: hidden`, with a stable scrollbar gutter) until the wheel has been
  quiet for 250ms: only a gesture's first wheel event can be cancelled, so the momentum scrolls on,
  and putting the page back after every step made it jump up and down for a second in Safari.
  Scrolling down, a key, a touch or a click thaws it at once. A finger on the screen and a dragged
  scrollbar pass freely. Under reduced
  motion there is no pin: the card is shown shrunk and the header on top. The flight path tip follows a line at 60% of the viewport as you
  scroll, eased by a critically damped follower (no jumps, no overshoot). Corners have a 140px radius.
  Under reduced motion the full path and the landed beetle are shown.
- **Sections:** contact card strip → brand cards (consulting / labs) → labs projects → consulting
  projects → experience timeline → contact CTA. Each chapter ends with a mini CTA. The consulting
  projects leave out the extra ones (`extra: true`), which only the consulting page shows.
- **Project cards:** large framed preview (16:10) in a faux browser chrome, title, client, years,
  stack chips, "Live demo" + "Case study". Consulting cards are live browser frames: a tall full-page
  screenshot (`scrollImage`, 1600px wide) scrolls from the top of the site down while the card moves
  through the viewport (`LiveScreenshot`, scroll-linked; static under reduced motion).
- **Landing pad:** when the beetle lands above the closing CTA band, two terracotta rings pulse out
  from the landing point, once per landing. While the CTA button is hovered or focused, a few white
  pollen dots drift into it (`animate-pollen`, motion-safe only).
- **Maikäfer card (easter egg):** resting the mouse on the flying beetle for 500ms opens a dark card
  ("Was ist das? Ein Maikäfer?", copy in `common.beetle`) that closes when the mouse leaves (150ms
  grace to move onto it). A click opens it at once, or pins a hovered one, and moves the focus into
  it: it then stays open until a click or the focus goes elsewhere, Escape, or another click on the
  beetle. The card follows the beetle as it flies and closes when the beetle hides at the start. The
  beetle shows a pointer cursor and grows to 115% while hovered or open. It is no tab stop and hidden
  from screen readers (`src/components/site/BeetleCard.tsx`). The header logo shows the same card
  after 1000ms on the Maikäfer alone (not the wordmark, `LOGO_MARK_AREA`); a click there still
  follows the link.
- Background: the hero photo only; the rest stays on `--background`.
- **Replacing the hero photo:** put it at `src/assets/hero/rufus-hero.jpg`, run `yarn hero:extend`
  (needs `OPENAI_API_KEY` in `.env.local`, sends the photo to OpenAI, about $0.20 per variant), pick a
  variant with `yarn hero:extend --pick .hero-variants/<file>.png`, then run `yarn hero:assets`. Check
  `headTop` (top of the hair), `personCenter` and `personLeft` in `heroPhoto` in
  `src/content/profile.ts`. A sharper original of the same photo needs no new extension: swap it in,
  run `yarn hero:extend --pick src/assets/hero/rufus-hero-extended.webp` and `yarn hero:assets`.
