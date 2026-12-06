# Driftwood

A browser extension that improves the Roblox website.

* Licensed under the [AGPL-3.0](LICENSE) license
* Driftwood is a fork of [RoSeal](https://github.com/RoSeal-Extension/RoSeal) (Copyright (C) 2022-2026 roseal.live), which is no longer maintained. Thank you to the RoSeal developers for their work.
* Driftwood is not affiliated with Roblox Corporation or with the RoSeal project.

Download the latest build from the [Releases page](https://github.com/ImLiwo/Driftwood/releases).

## Building the Extension
### Prerequisites
- Install [Bun](https://bun.sh)
  - If you already have Bun installed, please make sure it is up-to-date with `bun upgrade`
- Install zip if it is not already installed (Linux)
  - run `sudo apt-get install zip`

### Commands
* For Firefox code reviewers, please just use `bun run build --target firefox --release`. If you omit `--release`, it will create a development build, which will not match checksum of the submitted build.

- `bun run build --target <TARGET> [--release]`
  * TARGET = "chrome" | "firefox" | "edge" | "safari"
    * Safari target is currently unused and "experimental".
    * Edge target really is just "chrome" but different env just *incase* we need to do anything related to store policy changes.
  * Omit the brackets in `[--release]` for a release build, omit entirely for a development build.
  * Builds to the `dist/` directory

- `bun run redist`
  * This will build the extension for all targets for redistribution.
  * Builds to the `builds-dist/` directory

- `bun run icons`
  * Regenerates the extension icons in `src/img/icon/` from `src/img/icon/driftwood.svg`.

### Loading a development build
1. `bun run build --target chrome`
2. Open `chrome://extensions`, turn on Developer mode, click **Load unpacked** and pick the `dist/` folder.

## Data files
Some features read small JSON files from the [`data/`](data) folder of this repository, served through jsDelivr
(`https://cdn.jsdelivr.net/gh/ImLiwo/Driftwood@main/data/`). Edit and push them to update the data without a new release.
jsDelivr caches files for up to 12 hours; purge them at `https://purge.jsdelivr.net/gh/ImLiwo/Driftwood@main/data/<file>.json`.

| File | Used for |
|---|---|
| `grouped-datacenters.json` | Server region, location and distance in the servers tab |
| `roblox-experiments.json` | The Roblox Experiments settings tab |
| `launch-data.json` | Remotely turns off features (`disabledFeaturesV2`) that are broken by Roblox changes |
| `alerts.json` | Announcements shown in Driftwood settings |
| `experience-links.json` | Community links on experience pages |
| `experience-countdowns.json` | Countdowns on experience pages |
| `shared-experience-passes.json` | Passes shared between experiences |

## Configuration
The repository that hosts the data files is set by `DRIFTWOOD_GITHUB_REPOSITORY` in [scripts/build/constants.ts](scripts/build/constants.ts).

Open Cloud features (group creation dates, deleted user info and others) use a Roblox OAuth app when one is configured,
and otherwise fall back to an Open Cloud API key on the user's account. To use OAuth, register a public OAuth 2.0 app at
https://create.roblox.com/dashboard/credentials and build with the `DRIFTWOOD_ROBLOX_OAUTH_CLIENT_ID` and
`DRIFTWOOD_ROBLOX_OAUTH_REDIRECT_URI` environment variables set.

## Reminders (Development)
- The port for the dev WS server is `2923`
- The port for the dev API server is `4121`. In development builds, data files are loaded from it when it is running.
- The port for the dev WWW server is `35922`
