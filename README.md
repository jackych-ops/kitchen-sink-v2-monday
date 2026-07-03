# monday.com Kitchen Sink v2

A React + TypeScript reference app covering the monday.com Apps Framework — SDK, GraphQL API, and Webhooks. Built for hands-on training; every example is self-contained and runnable inside a monday board context.

---

## Prerequisites

- Node.js 18+
- A monday.com developer account
- The monday Apps CLI (`@mondaycom/apps-cli`)

Install the CLI globally if you haven't already:

```bash
npm install -g @mondaycom/apps-cli
```

---

## Running locally

### 1. Clone and install

```bash
git clone https://github.com/jackych-ops/kitchen-sink-v2-monday.git
cd kitchen-sink-v2-monday
npm install
```

### 2. Configure your tunnel URL

The Vite dev server needs to know your monday tunnel host so it accepts requests from monday's iframe. Open `vite.config.ts` and replace the `allowedHosts` value with your own tunnel URL — you'll get this in the next step.

```ts
server: {
  port: 8301,
  allowedHosts: ["YOUR_TUNNEL_URL.apps-tunnel.monday.app"],
},
```

### 3. Start the tunnel

In one terminal, start the monday tunnel. This proxies monday's CDN requests to your local dev server:

```bash
mapps tunnel:create --local-port 8301
```

Copy the tunnel URL it prints (e.g. `04bbfe077230.apps-tunnel.monday.app`) and paste it into `vite.config.ts` as shown above.

### 4. Start the dev server

In a second terminal:

```bash
npm run dev
```

### 5. Point your app feature at the tunnel URL

In the [monday Developer Center](https://monday.com/developers/apps), open your app version, go to the feature you want to test (Board View, Item View, etc.), and set the URL to:

```
https://YOUR_TUNNEL_URL.apps-tunnel.monday.app
```

Open the feature inside monday — the app will load from your local machine.

---

## Deploying to monday's CDN

When you're ready to push a build to monday's CDN (no tunnel needed):

```bash
npm run build
mapps code:push -c -d ./dist -i YOUR_APP_VERSION_ID
```

Find your App Version ID in Developer Center under **App Versions**. After pushing, update each feature's URL in Developer Center to the CDN URL that the CLI prints.

To promote a draft version to live so others can install it, go to **App Versions** and click **Promote to live**.

---

## Using with CodeSandbox

CodeSandbox gives you a full dev environment in the browser — no local install needed. This is the recommended path for training participants who don't have the monday CLI installed locally.

### 1. Open the repo in CodeSandbox

Go to [codesandbox.io](https://codesandbox.io), click **Import repository**, and paste:

```
https://github.com/jackych-ops/kitchen-sink-v2-monday
```

CodeSandbox will detect it as a Node project and run `npm install` automatically.

### 2. Install the monday CLI inside the sandbox terminal

Open a terminal in CodeSandbox and run:

```bash
npm install -g @mondaycom/apps-cli
```

### 3. Authenticate

```bash
mapps init
```

Follow the prompts to log in with your monday developer account.

### 4. Start the tunnel

```bash
mapps tunnel:create --local-port 8301
```

CodeSandbox exposes the port automatically and gives you a public URL. Copy the tunnel URL from the CLI output.

### 5. Update `vite.config.ts`

Replace the `allowedHosts` entry with your tunnel URL:

```ts
allowedHosts: ["YOUR_TUNNEL_URL.apps-tunnel.monday.app"],
```

### 6. Start the dev server

```bash
npm run dev
```

### 7. Configure your feature URL in Developer Center

Set the feature URL to your tunnel URL. Open the feature inside monday to see the app running from your CodeSandbox environment.

> **Note:** Each person needs their own tunnel URL — tunnels are tied to individual accounts. Don't share a tunnel URL between participants.

---

## Project structure

```
src/
  context/
    BoardDataContext.tsx   # fetches board items/groups/columns on load
    MondayContext.tsx      # wraps monday.get("context")
  components/
    ExampleShell.tsx       # shared wrapper with title, description, code snippet
    ItemSelect.tsx         # dropdown populated from board context, falls back to text input
    GroupSelect.tsx        # same pattern for groups
  examples/
    AppContext/
    AppFeatureKind/
    SdkActions/
    ListenEvents/
    ListenBoardFilter/
    StorageApi/
    AppSettings/
    GetWorkspaces/
    GetBoards/
    GetItems/
    GetUpdates/
    ColumnValues/
    GetSubitems/
    CreateItem/
    UpdateColumn/
    CreateUpdate/
    DeleteItem/
    ManageSubitems/
    UploadFile/
    Webhooks/
  hooks/
    useApi.ts              # wrapper around monday.api() with loading/error state
    useMondayContext.ts
```

---

## Key concepts

**Board data context** — `BoardDataContext` fetches up to 50 items, all groups, and all columns when the app loads inside a board context. `ItemSelect` and `GroupSelect` use this to render dropdowns automatically, so you don't need to paste IDs manually while demoing.

**`boardId` availability** — `boardId` is only in context when the app is opened from a Board View or Item View feature. It is not available in Dashboard Widgets or Workdoc Widgets. Examples that require it show a fallback message when it's absent.

**`monday.api()`** — all GraphQL calls go through the SDK's `api()` method, which handles auth automatically. The token comes from the monday iframe session.

**Webhooks** — the Webhooks example uses [Make.com](https://make.com) as the receiver. The challenge handshake (monday sends `{challenge}`, you must echo it back) must be handled by your webhook endpoint before monday will activate the subscription.
