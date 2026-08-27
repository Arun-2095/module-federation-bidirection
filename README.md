# Bidirectional Vite Module Federation demo

Two independent apps/repos, each both a **host** and a **remote** to the other:

```
host-app/     -> exposes host_app/ThemeContext, consumes remote_app/Routes
remote-app/   -> exposes remote_app/Routes,      consumes host_app/ThemeContext
```

Copy `host-app/` and `remote-app/` into two separate git repos if you want —
nothing in either one references the other's source, only its runtime URL.

Uses [`@module-federation/vite`](https://www.npmjs.com/package/@module-federation/vite)
+ `@module-federation/runtime`. `react`, `react-dom`, and `react-router-dom`
are all declared as `singleton` shared deps on both sides, so only one copy
of each loads, and remote-app's routes share the host's Router context.

## The "runtime, not build time" part

Neither `vite.config.js` lists the other app under `remotes`. Both are empty:

```js
remotes: {}
```

Instead, each app calls `registerRemotes([...])` from `@module-federation/runtime`
in application code (see `host-app/src/App.jsx` and
`remote-app/src/pages/Home.jsx`), then loads the exposed module with
`loadRemote('name/Module')`. That URL could just as easily come from an env
var, a config API, a feature flag, etc. — it doesn't need to exist when either
app is built.

## Run it

Terminal 1:
```bash
cd remote-app
npm install
npm run build && npm run preview   # serves remoteEntry.js on :5001
```

Terminal 2:
```bash
cd host-app
npm install
npm run build && npm run preview   # serves remoteEntry.js on :5000
```

Then open **http://localhost:5000**:
- `/` — host's own Home page, using its local `ThemeContext`, toggle the theme
- `/remote` and `/remote/about` — routes pulled live from remote-app; the
  remote's Home page also reaches back into the host and reads/toggles
  `host_app/ThemeContext` through `loadRemote`, proving it's bidirectional

You can also open **http://localhost:5001** directly to see remote-app
running fully standalone (it falls back to a "loading host theme…" message
if host-app isn't up).

> Note: `npm run dev` also works with `@module-federation/vite` (it serves a
> dev-mode `remoteEntry.js` too), but `build` + `preview` is the more
> reliable way to sanity-check real federation behavior since it's closer to
> production output.
