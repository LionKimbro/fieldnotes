# Fieldnotes: working rules

Read this before changing a report. Maintenance details are in `reports/havana-2026/HANDOFF.md`.

## Consistency

When you add, edit or review an entry, check that entry against this list and fix what does not match. Do not audit the whole report unless asked. If the user settles a new matter of consistency, add it here in the same change.

### Encyclopedia links
- Link every city or other named place, aircraft type, bomb or missile type, drone type and profiled person that an entry mentions, if an article exists.
- Grokipedia comes first, Wikipedia second.
- If a type has no article on either site, name it exactly and link the best page about that specific thing, such as a registry entry (`otherReference` in `background.js`). Do not substitute links to a general class: the leaflet plane links to its Marketplane registry page, not to amphibious or ultralight aircraft.
- Check both sites before calling an article missing. Grokipedia addresses are case-sensitive and vary: try `Summerland_Key,_Florida`, `Summerland_Key` and `summerland_key`. Open the page and confirm it is about the right subject.
- If Grokipedia has no article, tell the user in chat, so they can request one, and add it to `PENDING-LINKS.md`. Recheck an entry's pending links when you visit it.
- The links are set in `background.js`: `reading`, `mentions` and `placeReading`.

### Maps
- Every regional map shows the same pins. An entry highlights its own places but never adds or hides others. A new place goes in `locations` in `map.js` and then appears everywhere.
- Labels may drop out where pins crowd together. The dots stay.
- Exceptions: the drone range map on the evidence entry, the Havana Bay street map, and the fully zoomed-out world view, where pins would overlap.
- Ask before adding another exception.

### Claims and sources
- Always name who reports or claims something: a government, a person or an outlet. Never write a bare "Reported".
- Entries about the strike and its run-up open each claim with a certainty label, such as `{side:Trump}`. Levels are in `certainty` in `events.js`.
- Use at least two sources where possible, and link the original statement, post or official record when it can be opened. Say so when something was read secondhand.

### People and organizations
- Profile the public figures an entry names, if they matter to the story. Do not profile residents or workers named in reporting.
- Do not link pages that show a private person's home address.

### Photos
- Use a photo only where it genuinely relates to the entry. Prefer public domain or CC0. Never use AP, Reuters, AFP or other paid-license photos.

## Before finishing
Run `node scripts/export.cjs`, `node scripts/build.cjs` and the four `scripts/*test.cjs` files from the repository root. Pushing `main` publishes the site, so push only when asked.

## Links still to establish
@PENDING-LINKS.md
