# Unslop pass

Done with the unslop skill (unslop by Damir Sokolovsky, @heydamir, CC BY 4.0) on November 25, 2026.

## Audit

Light slop: built with its own palette, type and a drawn coffee bag, so this was polish mode. Signs found:

- A five-line hero headline that pushed both buttons below the first screen (`site.ts` hero title)
- The bag caption ran the tasting notes together in lowercase after a full stop ("our house blend. milk chocolate, toasted almond, red apple.") (`index.astro`)
- On the events page each date and its time sat apart, the time stretched to the middle of the row (`.when` in `events.astro`)
- Real-looking `.com` email addresses for a fictional cafe (`site.ts`)

No gradients on chrome, glows, gradient text, emoji, pill badges, uppercase tracked labels, 700+ weights, italic emphasis, trailing periods on labels, hype words, looping motion or `transition-all` were found.

## Direction

- Product: two neighbourhood cafes and a small roastery in Sheffield, for regulars checking hours and the menu, and for people buying beans
- Character: neighbourly, unfussy, a little bookish
- World: kraft paper bags, roast labels, glazed ceramic, shelves of books; kraft-tinted warm neutrals with glaze green as the one accent
- Moments: the drawn kraft bag with its printed roast label in the hero and on the roastery page
- Signature: the round, hand-stamped roast date, used only on coffees

## Changes

- Spacing: event date and time now sit together at the top of each row (4px apart)
- Color: no change needed (glaze green only on primary buttons, links and tasting notes; stamp red only inside the stamp)
- Copy: hero headline cut to "Coffee roasted down the street", so the open-now lines and both buttons fit the first screen; caption reads "Lamplighter, our house blend, roasted every Tuesday and Friday"; emails moved to `.example` addresses
- Type: no change needed (Gloock for large headlines only, Rethink Sans at 400 and 500, tabular figures on prices and times)
- Layout: first screen now composed as a whole, headline and actions centered against the bag
- Details: no change needed (dotted leaders on the menu, roast stamps only on coffees)
- Motion: no change needed (color transitions only)

screenshot-2: Menu page with espresso and filter prices and sizes
screenshot-3: Roastery page with the house blend's bag, tasting notes and roast stamps
