# Fieldnotes · Havana, first edition

This edition now lives in `reports/havana-2026/`. Run the export and browser tests from the repository root. The older map and photo acquisition scripts were written for the former root layout and need their paths updated before reuse. The site build is described in the root README.

Open [index.html](index.html) directly in a modern browser. No install, network connection, remote map service or server is required to explore. External sources open online. This edition was expanded on 29 December, with a reporting cutoff of 29 December 2026. Statements, talks and the Security Council were followed to the end of that day; other entries were last checked at 13:11 UTC. It covers June 2025 through December 29, 2026. The first pass had an evidence cutoff of 10:41 UTC and is preserved in Git history.

## Start here next time

House rules that apply to every entry are in [CLAUDE.md](../../CLAUDE.md). Missing encyclopedia articles are in [PENDING-LINKS.md](../../PENDING-LINKS.md).

Read [the linked evidence ledger](research/LEDGER.md). Source IDs in sources.js are stable. Append new entries to preserve the numeric citation order. events.js holds the chronology, profile notes, place keys and labeled related-event links. Each paragraph ends with its sources in brackets. Add entries in narrative order. Keep the difference between dates of publication and occurrence explicit. For an update, change the cutoff in index.html and app.js and the ledger heading in scripts/export.cjs. Keep a dated snapshot first. Run `node scripts/export.cjs` from this folder to regenerate the ledger and check references. The event fragment in the URL supports links such as index.html#fox, #march, #release, #impact and #evidence.

The opening view centers on the impact. Arrow keys step through the story or the isolated track. Choose Full story for the policy background, or click a track name to isolate it. Click again to clear. The timeline uses a linear time axis and an overview of the entire reporting period. Drag the grid, use horizontal scrolling or Shift-wheel, or drag the overview. Numbered groups zoom to their contents. Untimed entries on December 28 are grouped editorially. The map accepts drag, buttons and Shift-wheel. Government seats and regional pins provide context. They should never be read as the exact position of an official, a flight or a vessel.

## Research expansion · December 29

That expansion brought the edition to 46 events and 81 registered source links. The original source keys and event fragments are preserved. The updated briefing links to the fuel restrictions, humanitarian response, historical drone evidence, assessment of the U.S. photographs and Cuban response. The fuel chronology includes import restrictions and exceptions, economic measures, sanitation, public protests, water, health care and agriculture. The reported volume of U.S. private-sector fuel imports changed over time and has been subject to revised trade data; Cuban official estimates are attributed to the government.

Original Cuban material includes the Granma interview with Díaz-Canel, the Cuban government's December 28 declaration, the Cuban president’s public video, Cuban state television reporting and the foreign minister's statement lodged with the UN. Some original pages were inaccessible during this research; where available the matching Spanish-language reproduction or independent report is cited alongside the original link. The provided BBC and New York Times source pages were inaccessible directly. The BBC headline and summary were indexed, and the festival announcement and AP account confirm the event. UNAM reproduces an excerpt of the February 20 New York Times report. These access limits are recorded in the source entries. The generated ledger includes the original URLs and accessible supporting sources.

On drones, elTOQUE's May 22 analysis and La Nación's December reporting discuss the 2025 official photograph of a drone for firefighting and apparent military adaptation shown in Cuban television footage. This documents earlier drone technology without verifying the 300-plus inventory, imported long-range attack systems, the contents at the struck warehouses, or an imminent attack. The published images cited by El País, AP and ABC News come from the same U.S. disclosure and are interpreted with that dependency in mind. No strike photographs have been copied into the report.

Approximate city pins for Morón, Matanzas and Haina support the new geography. The new entries link to verified Wikipedia pages; Grokipedia articles could not be verified during this pass. Coordinates use city context from [Morón](https://www.geodatos.net/coordenadas/cuba/moron), [Matanzas](https://ungegn.un.org/dashboard/cities/details?id=3015) and [Haina](https://www.geonames.org/11154697/bajos-de-haina.html). The map continues to use archive photographs for illustration.

## Drone expansion · December 29

Three entries were added: shipyard (April 13), droneorigins and seadrones. The report and evidence entries were revised. The edition now has 70 events and 130 sources, with the same cutoff.

- State Department report: PDF pages 93-94 were read directly. The passage says "intelligence reports suggest", and its only link, on the word "acquired", goes to the Jerusalem Post summary of the May 17 Axios story. Do not count the report as independent confirmation. It may still rest on unpublished intelligence.
- droneorigins is dated May 23, 2026, the date of the Infobae review, because the timeline does not extend back to 2012 or 2024.
- Hull counts differ: El País says roughly a hundred, USNI and the New York Times say dozens. Both are kept.
- Range estimates conflict and are attributed individually. Hann's estimate comes from the Washington Post through Stars and Stripes.
- CNN's original returned an access error. Its report is cited through Ukrainska Pravda. Only one of its sources described Russian deliveries.
- No prior public reporting of Cuban military surface drones was found. This describes our search, not proof that none exists.
- elTOQUE blocked access in this pass. It is run by exiled Cuban journalists and has received U.S. State Department grants, which it says do not affect coverage. Its May 22 article was not reread.

Next leads: elTOQUE's original drone article, the CNN original, the Washington Post identification of the orange aircraft, and Granma's 2018 coverage of the shipyard.

## Released photo carousel · December 29

U.S. officials posted eleven distinct images on December 28. Trump posted all eleven: ten separate posts at 02:05–02:07 Eastern, then one with his statement at 02:08. Rubio and Hegseth each reposted four. No other official images were found, but the White House, Pentagon and Southern Command accounts could not be listed, so check again. The set lives in `released` in photos.js, in carousel order, with sourced notes for each photo. `galleries` says which entries get a carousel: evidence has all eleven, seadrones the seven naval ones. Any released photo opened elsewhere can flip through the full set in its pop-up.

Five of the eleven are listed as public domain on Commons. The other six are marked `gov`: official releases whose author is unknown, so their public domain status is unconfirmed. Room matches described as "our own comparison" are ours, not sourced. The DroneXL range article is from 15:10 UTC on December 29, after the general cutoff, and says so in its source note.

## Drone range map · December 29

The evidence entry has its own regional map. jump() sets exhibit to 'ranges'; atlas() clears it. drawRanges() in map.js draws true-scale rings of 20 miles (Hann, Skywalker X8) and 62 miles (Bendett) around the shipyard, with outline only and no shading, plus a line to Key West and three notes. The usual pulsing halo is hidden there because it looks like a range ring. "About 103 miles" and "about 500 miles" are great-circle measurements made here, not sourced figures; the familiar 90 miles is from the nearest part of Cuba. The interaction test checks label collisions at seven widths.

## Photographs and same-day groups · December 29

Photos must match their entry. New ones are public domain or CC0 only; no AP, Reuters, AFP or other paid material. The generic Havana waterfront, Palace of the Revolution and Caracas photos were removed. An entry with no fitting photo has an empty image field and shows none, which currently includes most civilian entries. photos.js holds the caption, credit, license, a note on what the photo does and does not show, and a focal point.

Check a Commons license before trusting it. "Facility damaged by the 2026 United States attack on Cuba.png" is labeled public domain but appears to be AP's (deletion request open). "Caracas Helicopter 2026.jpg" is labeled CC0 but carries a Reuters caption. Neither is used. The drone, hull and reconnaissance pictures were posted by U.S. officials; their photographers are unknown, so their public domain status rests on the Commons listing. The blackout pairs in night.webp and nighttwo.webp are CIRA/NOAA stills placed side by side with dates added. Still missing: strike damage, protests in Cuba, waste and fuel lines. CC0 photos of December 28 protests abroad (Paris, Barcelona, Los Angeles) are on Commons if an entry on them is added.

The ciavisit entry is dated May 14, per AP and ABC. The Commons page for its photo says May 15.

In the timeline, inseparable() finds groups that share one date and have no clock times. Two such entries are drawn as a stacked pair. Three or more open inside their track, tracked by the opened variable, and add height to that track. Below 720px the list appears under the chart instead. All other groups still zoom.

## Oil supply thread · December 29

directLinks now runs caracas → ultimatum → energy → ration. The arrows mean that the raid cut off Venezuelan oil, Trump announced that no more would follow, the order pressed the remaining suppliers, and Cuba rationed fuel. They do not claim the raid was the stated reason for the order; no source found says so. Supplier shares conflict (Reuters and the Financial Times) and both are given. Hovering over the raid also traces everything downstream of energy.

Arrows now attach to numbered groups when every member predates December 28, or when all members have exact times. One arrow is drawn per pair of cards. Mixed strike-day groups stay unlinked so that no order is implied. Cards on different tracks that overlap horizontally are joined top to bottom.

## Bomb guide and strike damage · December 29

bombReading in background.js adds a Bomb guide to any entry whose text names a bomb in the bombs list, currently GBU-39 (release and impact). To add another, extend reading and bombs.

The building count comes from the Washington Post through CiberCuba and from the opening of a New York Times story. The single injury rests on Cuban government and state media accounts. The guard's name is omitted because it adds nothing for readers. Caine's claim of advance notice to Cuba is disputed. The exact GBU-39 variant has not been disclosed.

## Topic selectors · December 29

The buttons beside the time ranges highlight one topic across all tracks. Hover or keyboard focus previews, click commits, and a second click releases. Only one topic can be committed. Non-matching events fade and stay clickable. Nothing is filtered or moved. The Tracks buttons still filter.

Topics and their descriptions are in the topics object in events.js. eventTopics assigns them by event ID, separated by spaces. A new event without a valid topic throws an error. Tag what an entry is about, not everything it mentions. These are editorial labels: Attack includes threats and preparations before December 28 and the responses after it; Embargo covers fuel and trade restrictions and their direct effects.

showTopic in timeline.js marks elements after each redraw. A group is lit if any member matches and its badge shows matches out of the total. The event-hover trace takes visual priority while active. Run `node scripts/topic-test.cjs` for these checks.

## Civilian track expansion · December 29

A gap between March 25 and September 30 on the Civilian track reflected the first research passes, not a lack of reporting. English and Spanish searches added 21 civilian entries and 36 sources, for 67 events and 117 sources. All added material was published before the existing 13:11 UTC cutoff, which is unchanged.

The user asked that ambiguity be stated in the entries and not block publication, and that highly specious material be left out. Points to preserve:

- National blackouts: OnCuba and EFE count eight by September 18 (March 16 and 21; July 6, 10 and 14; August 2 and 3; September 18). ACAPS counts seven and CBS at least six. The August 3 failure is the main dispute. Al Jazeera and OnCuba report it; Martí does not. March 4, a mid-May eastern outage, August 1 and August 27 were partial.
- Protests: Cubalex and the Observatorio Cubano de Conflictos measure different things. Never add or compare their totals directly. ACLED describes a decline from August; Cubalex shows a small rise from September to October.
- Water: UN and official figures range from 2.3 to 3.5 million and use different definitions and dates.
- Surgery backlog: the number of children stayed at 11,000 between April and May, and no counting method was given.
- Dengue: both reports use one outside estimate. One reports a 32% August increase that its own numbers put near 48%.
- protestcount is dated June 30 because it is a monthly total. schoolclose is dated June 15, the start of a gradual closure. Entries marked Reporting use the publication date.
- The clock times reported for blackouts are omitted from the timed axis, which is reserved for the strike sequence.

Access limits: OCHA's August monitoring report, the ReliefWeb situation report, The New Humanitarian, Diario de Cuba, CubaNet and Periódico Cubano blocked access. Only the OCHA report is cited, for indexed text, and its source entry says so. The June 4 UN briefing is an automatic transcript. Several outlets are partisan or state-funded and are labeled in sources.js: Martí Noticias (U.S. government-funded), ADN Cuba, Cubalex and the Cuban observatories.

Left out as unverified or too weakly sourced: detainee totals for the May protests, individual dengue deaths, claims that hospitals evacuated intensive care units, convoy tonnage, and a 900,000-person food emergency figure whose source page could not be opened.

No arrows were added to directLinks. The new entries use related links only, since the reporting describes several overlapping causes. Next leads: primary OCHA monthly reports, original UNE notices for each blackout, Cuban health ministry data and more reporting from outside Havana.

## Statements, contacts and people · December 29

Eight entries were added: leaflets, airwarning, statement, contact, readytalk, reply, council and call. dec19 was rewritten from the official transcript. The edition has 81 events and 187 sources, including the UN voting records added to embargovote.

- dramatic (December 18) was added later. Quotes were checked against the White House video captions and the Roll Call transcript; its photo is a frame from that public domain video.
- Claim labels: a paragraph can open with {level:who}, for example {side:Trump}. Levels are in the certainty object in events.js. "On record" means the original was read; it never means the content is true. Entries tagged Attack from December 4 on must have at least one label. Always name who reports or claims something. Never use a bare "Reported" status.
- People: each profile belongs in people, nameForms and directory. A portrait is optional; initials appear without one. No free portrait was found for Soberón, Álvarez Casas or Romero Curbelo. Organizations are in groups.
- Rodríguez Castro and Bruno Rodríguez are different people. nameForms matches longer names first.
- Rubio said Cuba threatened to shoot down a civilian plane. The December 8 text does not say so. Seek the State Department's basis for this.
- Not opened: the New York Times and Bloomberg reports of the Rubio call, the Washington Post report of December 25, the Wall Street Journal interview, the full Baier clip and the transcript of the Cuban foreign minister's press conference. All are cited secondhand and marked.
- A post's time on X comes from its ID, converted to Havana time.
- Left out: a video's claim that Cuba issued threats hours before the attack. The December 27 posts do not support it. Mylrea's later arrest is also omitted as irrelevant.
- Next leads: detentions of opposition figures after the strike, reopening of airspace on December 29–30, any published record of contact.

## Timeline revision · December 29

The design experiment moved the timeline above the map. The original evidence cutoff and 27 entries are unchanged. In timeline.js the units are Havana calendar minutes. The scale is proportional at each zoom level. Day-only items use a full calendar day as a reporting window. Labels may move to avoid clipping, so use dots and bars for position. At close zoom an adjacent column separates untimed responses from the minute scale. The supported sequence is order → release → impact. Return branches from release, independent of the reports about residents waking. The reporting does not establish whether the return began before or after impact. The visible arrows are curated in drawTimeline, separately from the looser background links in events.js. Revisit these links if new evidence comes in.

The Two days preset shows estimated morning and afternoon windows. Gradient intensity is an editorial timing cue, not a probability or a measured flight duration. The 25–26 December band covers two dates of reporting. The clock switch uses the known December offsets. When adding future dates, update the story bounds, presets, periods, clock handling, related links and arrows. Test whether new same-day events can be reached without introducing a clock time.

Encyclopedia URLs are in background.js. They are supplemental reading and do not count toward the evidence index. Both publishers’ page titles were checked for all five aircraft. The F-35A uses the family entry. Grokipedia lists Dan Caine as Daniel Caine. Bruno Rodríguez Parrilla now has a Grokipedia biography, which replaced the foreign relations article. His Wikipedia link is biographical. Public figures without full profiles have supplemental links when named. Keep the subject names and aircraft aliases in sync with the copy. The links and supporting notes are in [Background reading](research/BACKGROUND.md).

Run `node scripts/timeline-test.cjs` for the chart checks. They use the same local Playwright and Edge setup as the original smoke test. The added runtime files are timeline.js, timeline.css and background.js. Keep them beside index.html.

## Event chains, pins and place articles

Both the main chart and the overview use calendarGuides in timeline.js. Faint rules mark the start of each month, with darker lines and paired years on January 1. These guides are independent of the automatically spaced date and time labels. When space runs out, the year pair moves inward and the line stays on January 1. The pinned header follows the year or years visible on screen, including during horizontal scrolling on narrow screens. The date readout covers the entire selected window. The overview always covers the full story, including January 2027 for label space. This does not extend the reporting cutoff.

The map distinguishes an event’s main places from its broader location index. In events.js, the first place plus any additionalPins form the highlighted set. Keep those extra keys in the event’s places list too. For May 17 the two markers identify the possible targets in the allegation. Havana stays available for context. A place page highlights only the selected location.

Hover a timeline event or use Tab to focus it. In timeline.js, directLinks supplies both the connectors and the directed walks. Blue traces earlier steps, rust traces later consequences and the dark card identifies the starting event. Both walks start from the hovered event or group. Never reverse direction partway through a walk. For example, residents waking and the aircraft returning are separate branches. The two counts include steps outside the visible window. The field links in events.js also includes background and comparisons, which are excluded from the walks. Where the reporting supports no direct step, only the event is emphasized.

Map pins, their text labels, place names underlined in the location guide and the Browse places rows use openPlace in app.js. The place fragments include #place-hav, #place-ny and #place-gtmo. The Casablanca marker opens Havana, where a separate link opens the shipyard notes. The Location guide uses placeReading, localTopics, eventSites and the event's places array. Distinguish named sites, countries and the report's approximate geographic context from verified event positions. Don't use an encyclopedia article to infer a position.

Run `node scripts/interaction-test.cjs` for hover and focus, branch separation, place navigation, mobile layout and guide checks. Run the timeline and original smoke tests above as well. All use the working directory of this repository.

## Reporting judgments and leads

- The user especially wanted the December 27 Fox phone call. The report by Bonny Chu and Trey Yingst carried by AOL and the Guardian agree on “We have a chance to free Cuba.” The call included an allegation of missile and drone production. I could not verify the verbatim prompt, a sudden change in intelligence or a particular Cuban act provoking the comment. Watch for complete call audio. The related March 16 pool transcript does document a reporter asking about Iran and Venezuela. Keep those exchanges separate.
- Reuters and Defense News report the same briefing. The order was 06:25 UTC, release 06:48 and impact 06:57. Air & Space Forces distinguishes release from impact. Reuters reports a nine-minute interval. Some summaries collapse the two. Cuba canceled the autumn clock change, so do not trust older browser time zone tables. The offset switch is specific to this December sequence. Check offsets anew for future dates.
- Evidence for the attack includes on-site AP reporting. Aircraft, warehouse count, bomb count and sequence rely primarily on U.S. sources. One injury is a Cuban presidential report. Seek hospital and local records, independent commercial imagery and specific evidence about the contents. Avoid treating reported weapons capabilities as proof of imminent intent. The Cuban response here relies on attributed reporting, including AP and EFE. Look for original Cuban ministry statements in Spanish next.
- The Casablanca symbol locates a general area using RTVE reporting and OpenStreetMap geography. Its rings are decorative. No validated impact polygon or fighter departure airfield was available. Guantánamo was a defensive preparation site in the accounts reviewed. There is no asserted flight from it.
- Watch diplomatic departures, UN action, U.S. congressional notifications, follow-up military activity, civilian impacts and corrections. Check the policy chronology against original interviews and official notices, particularly November 12 and December 22. The retrospective Anadolu timeline supplies some dates. Some entries rely on indexed excerpts. The links point to publishers, not preserved copies of articles. The political motive discussion is interpretation only.

## Implementation

The runtime is index.html, style.css, the four data and application files events.js, sources.js, photos.js, app.js, plus map.js and assets/. Keep them together. Original source links, credits and licenses appear in the Sources view. D3 7.9 and TopoJSON Client 3.1 are local. Map inputs were world-atlas 2.0.2 countries at 50m and 10m scales, and OpenFreeMap planet 20261227_080001_pt at zoom 14. The local bay map is a styled street map, not overhead evidence.

.work is disposable development material, including cached Wikimedia pages and original images for credit verification, tiles, source geometry, screenshots and temporary npm modules. It is excluded from distribution. scripts/maps.cjs and scripts/tiles.py document the map build. The photo scripts are acquisition notes, not runtime dependencies. They assume this machine’s curl and ImageMagick. scripts/test.cjs uses playwright-core under .work and installed Edge. Run from the project root. Tests exercise the local file, desktop and mobile layouts, all event entries, people, source search, clock switching and tooltips.
