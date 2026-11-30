# AMTE workshop website

Source of https://amte-workshop.github.io: the current edition, AMTE++ 2027, and the past editions since 2021.

## Current edition

One static page plus `/imprint/`, built with Astro in Docker. Nothing but Docker is needed.

```sh
docker compose up -d --build   # development server with live reload: http://localhost:4321
docker compose down
docker build --target dist --output type=local,dest=dist .   # type check and static build into dist/
```

All content is in `src/event.config.ts`.

- **Submission:** set `cfp.submissionOpen` to `true` once ISC has opened the AMTE++ form in Linklings.
- **Program:** fill `program` and set `programOnline` to `true`.
- **Speakers and accepted papers:** fill `speakers` and `papers` and set `speakersOnline` and `papersOnline` to `true`. Portraits go to `public/speakers/`.
- **Program committee:** add members to `programCommittee` after they have confirmed.

The logo and the images `favicon.svg`, `apple-touch-icon.png`, and `og.png` in `public/` are generated outside this repository. `og.png` shows the paper deadline and has to be regenerated when the dates change.

`src/assets/ISC27_Logo_Motto_Datum_RGB_Outline.png` is the official ISC 2027 logo with date and place, copied unchanged from isc-hpc.com. ISC asks its workshops to show the logo and the dates. The ISC logo guidelines forbid any change and require a clear space of the height of "ISC" (a tenth of the logo width) on all sides and a width of at least 55 mm. The build only scales the file.

## Past editions

The editions 2021 to 2026 are static copies of the former Jekyll site. They live in `public/2021` to `public/2026` and `public/assets`. Astro publishes `public/` unchanged, so every old address keeps working. The former root pages (`/committee`, `/papers`, and so on) redirect to `/2026/`.

`past-editions.sha256` holds a checksum for each of these files. Every build on GitHub checks them and fails if a file is missing or has changed. After an intended edit of an old page, write the list again:

```sh
find public/2021 public/2022 public/2023 public/2024 public/2026 public/assets -type f -not -name .DS_Store | LC_ALL=C sort | xargs shasum -a 256 | sed 's|  public/|  |' > past-editions.sha256
```

The Jekyll sources are kept in the tag `jekyll-2026`.

## Publishing

Every push to `main` builds the site and publishes it (`.github/workflows/website.yml`). Pull requests are built and checked, but not published.

## Design

- Fonts: Fira Sans, Charis SIL, and Source Code Pro, all under the SIL OFL. The site serves them itself and makes no external requests.
- The theme follows the system setting. The switch in the header overrides it.
- Started from [Astro Symposium Site Lite](https://github.com/formchime/astro-symposium-site-lite) (MIT, see `LICENSE-template`).

