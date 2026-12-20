# NU Koeriers

[![Hosted on Wolkie](https://wolkie.app/badge.svg)](https://wolkie.app)

[NU Koeriers Hoogeveen](https://nukoeriers.nl/) is one Dutch page served from `public/` with no package installation or build step. Edit `public/index.html` for text and contact details, and `public/styles.css` for layout. Keep the four telephone links in sync.

## Preview

Open `public/index.html` directly in a browser. Check both phone and desktop widths. Follow all four navigation links and check the phone and email destinations without placing a call or sending mail.

## Release

Wolkie reads `wolkie.toml` and serves only `public/`. From a clean checkout of the reviewed, merged revision, run the following for an authorized production release.

```sh
wolkie status --app nukoeriers
wolkie deploy . --app nukoeriers --workspace mauricekleine
```

Record the previous live deployment ID before deploying. Check the homepage on `nukoeriers.nl`, `www.nukoeriers.nl` and `nukoeriers.wolkie.dev`. Verify images, navigation and contact links, and confirm missing paths return 404. To restore the previous release, use `wolkie rollback --app nukoeriers --to <previous-deploy-id>`.
