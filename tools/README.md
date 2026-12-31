# Making events.json and tension.json each day

Needs Node 22 and access to `data.gdeltproject.org`. No key or account. Run from the repository folder.

1. `node --use-env-proxy tools/signals.mjs collect` prints numbered reports from the last two days, and events already pinned. About 15 seconds, or 45 on the first run. If it prints INCOMPLETE, stop: yesterday's files stay as they are.
2. Write `tools/state/picks.json`, a list of at most 60 events:
   `{"k":"Lebanon","place":"Tripoli","near":true,"kind":"strike","title":"...","ids":[85,91,60]}`
   - `k` and `place` must be in `places.json`. `node tools/signals.mjs places Lebanon trip` finds spellings.
   - Pin only a place that a headline or its article names. If it isn't listed, use the nearest listed town with `"near":true`. If no place is given, skip the event.
   - `kind` is `strike`, `clash`, `attack` or `other`. Pin violence, not statements, trials, accidents or anniversaries.
   - `ids` are 1 to 4 reports of the same event from different publishers. They drive the source rating, and three set off a phone alert, so leave out any report that might be about another event. Prefer independent publishers to state media.
   - `title` is a short sentence in our own words, never a copied headline. Say who claims what when it is disputed or comes from one side.
   - If more publishers now report an event that is already pinned, pin it again with the same place, kind and title. The publishers are added together.
3. `node tools/signals.mjs apply` checks the picks and writes both files, or refuses and says why. `--check` writes to `tools/state/` instead.
4. Commit `events.json`, `tension.json` and `tools/state/days.json` only. The other files in `tools/state/` hold publishers' headlines and are ignored by git. Keep them out.

`node tools/signals.mjs headlines`, after `collect`, prints headlines about changes of leader or conflict. It can replace the Google News searches in the daily check behind `updates.json`.

## The score

Conflict status (at war 50, indirect 20), plus up to 30 for headlines about fighting that name the country in the last seven whole days (30 x the square root of headlines / 200, full at 200), plus up to 20 for pinned events. Copies of one headline count once.

## Licence and limits

GDELT allows any use of its data, commercial included, and redistribution, without a fee. Every use must cite The GDELT Project and link to https://www.gdeltproject.org/ ([terms](https://www.gdeltproject.org/about.html#termsofuse)). This covers GDELT's data, not the articles, so publish only our own words, the publisher's name and the link.

- Only English-language reports are read. In the test on 31 December 2026, Reuters, AP, France 24, The Times of Israel and The Kyiv Independent did not appear in GDELT, and Myanmar was thinly covered.
- Several publishers can carry the same agency report, so the number of publishers is not proof.
