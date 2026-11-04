[![spool. A canvas for working things out. A weather app prototype playing live on the canvas.](https://raw.githubusercontent.com/liamvinberg/spool/main/docs/assets/spool.jpg)](https://spool.page)

[Website and live demo](https://spool.page) · [Download for Mac](https://github.com/liamvinberg/spool/releases/latest/download/Spool.dmg) · [Contributing](CONTRIBUTING.md)

spool is a local-first prototyping canvas for websites, apps and presentations. Your agent writes live TSX frames into your repo, and you play the flows between them like a real app.

Free on your Mac, with the source on GitHub. [Spool Cloud](https://spool.page/#cloud) for teams, from $16 a seat. Pre-1.0, actively developed and used every day.

## Get spool

### Mac app

[Download Spool for Mac](https://github.com/liamvinberg/spool/releases/latest/download/Spool.dmg)

Apple silicon, macOS 14 or later. Includes everything you need and updates itself.

### Command line

```sh
npm i -g spool.page
cd your-product
spool init
```

Node 22.19 or later. macOS and Linux; on Windows, use WSL. Open the canvas in Chrome.

If your npm setup blocks dependency install scripts, use `npm i -g spool.page --allow-scripts=esbuild` to permit esbuild’s required install script.

## Work with your agent

The agent rail runs the agent you already use, **Claude Code**, **Codex** or
**pi**, with its own login, models and settings. Spool includes no agent; with none installed,
the rail shows how to install one. See [agent requirements and permissions](docs/agents.md).

Ask your agent to run `spool skill`, then describe what you want to make. Your agent writes TSX frames into your project’s `design/` folder, and spool shows the result on the canvas.

- **Try it live.** Click buttons, fill in forms, and walk through flows between frames.
- **Compare directions.** Put variations side by side, then keep the parts that work.
- **Design with a method.** `npx skills add liamvinberg/spool --skill spool-design` gives your agent spool-design: rounds of takes by designer agents, a winner adopted into the app, and a canvas kept in step with your code.
- **Keep your files.** Frames and shared components live in your project. Use Git to track changes.

## Commands

```sh
spool             # open your canvas in the browser
spool init        # create design/, register the project, and open its tab
spool open        # register an existing project and open its tab
spool remove      # forget the registered root; project files stay untouched
spool serve       # start the daemon; any spool command starts it too
spool autostart   # start at login on macOS; spool autostart off removes it
```

`spool --no-open` prints the canvas address. The released daemon uses `http://localhost:7766` by default. [local.spool.page](https://local.spool.page) finds the daemon on your machine and takes you there.

## Limits

A team project on [Spool Cloud](https://spool.page/#cloud) holds:

- **1 GB** per project.
- **25 MB** per file. A bigger file stays on the Mac that wrote it, and the next spool command your agent runs there names it. Spool never compresses anything: shrink video and large images before they go in `design/`.
- **30,000 saves** per editor per project a month.
- **120 saves a minute** per project, with up to 2,000 at once.

There's no limit on people.

## Develop

```sh
pnpm install
pnpm dev <command>   # the checkout cli. own state dir (~/.spool-dev), own port (7767)
```

Real projects run the released version; a checkout daemon serves beside it on its own port and state dir (the `dev` script sets `SPOOL_DIR` and `SPOOL_PORT`). Shipping: changesets on main feed the release PR; merging it is the one human gate, and the publish workflow re-runs the gates, then npm trusted publishing releases `spool.page`.

[`CONTRIBUTING.md`](CONTRIBUTING.md) covers the gates, what gets merged, and how to find your way around the source. [`GLOSSARY.md`](GLOSSARY.md) is the canonical vocabulary and [`docs/adr/`](docs/adr/) records why the load-bearing decisions went the way they did.

## License

[FSL-1.1-MIT](LICENSE.md), the [Functional Source License](https://fsl.software). Use spool for your own work, at a company too, and read, change and share its code. The one thing it rules out is selling a product that competes with spool. Each release becomes MIT two years after it comes out.

Third-party components keep their own licenses, listed in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

Security issues go to [`SECURITY.md`](SECURITY.md), never to a public issue.
