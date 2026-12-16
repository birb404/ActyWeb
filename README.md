# ActyWeb

Static site for [actyweb.se](https://actyweb.se/). The original Swedish [maintenance notes](README.txt) describe the main site and demos.

## Local preview

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` with Python 3. No build, package installation or sign-in is needed.

- [ActyWeb](http://127.0.0.1:8000/)
- [INKARADOX](http://127.0.0.1:8000/inkaradox/)
- [INKARADOX privacy policy](http://127.0.0.1:8000/inkaradox/privacy/)

## Maintenance

Keep the INKARADOX pages, stylesheet and assets together in `inkaradox/`. Check both directory URLs and the links between them after edits. Keep the public description in sync with the distribution app. Never store authorization material, job records or private reports in this site.

The repository uses GitHub Pages with a custom domain. Preserve `CNAME`, the existing publishing source and the root site. Publishing requires operator approval.
