# osint-live-data

Daily data files for the OSINT Live app.

- `updates.json`: country conflict status and leader changes, each with its sources. `at` is the time of the last check, in milliseconds since 1970.
- `events.json`: reported events of the past week, each with a place, a short description in our own words, and links to up to four publishers.
- `tension.json`: a score from 0 to 100 for each country, with its parts and up to 30 days of history.

Events and scores are worked out from data by [The GDELT Project](https://www.gdeltproject.org/). Linked articles belong to their publishers.

`tools/` makes `events.json` and `tension.json`. See [tools/README.md](tools/README.md).

## Waiting list page

`index.html` and `privacy.html`, with their files in `site/`, are the waiting list page for the app. Before it goes live, set the Kit form number in `site/join.js`, and the name and contact address in `privacy.html`.
