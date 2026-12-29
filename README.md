# Fieldnotes

Fieldnotes is a collection of interactive field reports. Its first edition explores the reported December 2026 strike on Havana through a timeline, map, and linked sources.

Open [the Havana report](reports/havana-2026/index.html) directly in a modern browser, or build the publication with Node.js:

```sh
node scripts/build.cjs
```

Open `site/index.html` to browse the result. The build copies only an explicit set of runtime files; research notes, scripts, and development files are not published. `site/` is generated and should not be committed.

Each report lives in `reports/<slug>/`. The site index is generated from `reports/manifest.json`. A report must list its own runtime files in that manifest. Add a report there and run the build; preserve established report URLs and source links. The first edition's [handoff](reports/havana-2026/HANDOFF.md) and [research ledger](reports/havana-2026/research/LEDGER.md) document its reporting and maintenance details. Its test scripts run from the repository root and currently require the local `.work` Playwright setup and Microsoft Edge described in the handoff.

## Publishing

The included workflow builds and deploys `site/` to GitHub Pages when changes are pushed to `main`, or when started manually. After pushing to GitHub, select **Settings → Pages → Build and deployment → GitHub Actions**. The workflow uses relative links so it also works at a repository's `/repository-name/` URL. Publishing is not enabled until the repository is configured on GitHub.

## License and attribution

Project-authored software is dedicated to the public domain under [The Unlicense](LICENSE). Project-authored reporting and other original non-code material are offered under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/), to the extent the contributors have the rights to do so. Third-party assets, including photographs, fonts, map data, and libraries, have their own terms; consult each report's source and media credits and license files. Neither dedication changes rights held by others. Source articles remain the property of their respective owners.
