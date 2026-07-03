# monday.com Kitchen Sink v2

A React + TypeScript reference app covering the monday.com Apps Framework — SDK, GraphQL API, and Webhooks. Built for hands-on training; every example is self-contained and runnable inside a monday board context.

**Relevant docs**
- [Apps Framework overview](https://developer.monday.com/apps/docs/intro-to-monday-apps-framework)
- [Apps CLI reference](https://developer.monday.com/apps/docs/quickstart-view)
- [monday SDK (monday-sdk-js)](https://developer.monday.com/apps/docs/monday-sdk-js)
- [GraphQL API reference](https://developer.monday.com/api-reference/docs)
- [Context object](https://developer.monday.com/apps/docs/context)
- [Webhooks](https://developer.monday.com/apps/docs/webhooks-notifications)

---

## Using with CodeSandbox (recommended for training)

CodeSandbox gives you a full dev environment in the browser — no local install needed. This is the recommended path for participants who don't have the monday CLI set up locally.

### 1. Open the repo in CodeSandbox

Go to [codesandbox.io](https://codesandbox.io), click **Import repository**, and paste:

```
https://github.com/jackych-ops/kitchen-sink-v2-monday
```

CodeSandbox will detect it as a Node project and install dependencies automatically.

### 2. Get your monday API token

In monday.com, click your profile picture, go to **Developers**, then **API** in the left sidebar. Copy your personal API token.

### 3. Install the monday Apps CLI

Open a terminal inside CodeSandbox and run:

```bash
npm install -g @mondaycom/apps-cli
```

### 4. Authenticate

```bash
mapps init -t YOUR_API_TOKEN
```

Replace `YOUR_API_TOKEN` with the token copied in step 2.

### 5. Start the tunnel

```bash
mapps tunnel:create -p 8301
```

The CLI will print a tunnel URL like `04bbfe077230.apps-tunnel.monday.app`. Copy it.

### 6. Update `vite.config.ts`

Replace the existing `allowedHosts` entry with your tunnel URL:

```ts
server: {
  port: 8301,
  allowedHosts: ["YOUR_TUNNEL_URL.apps-tunnel.monday.app"],
},
```

### 7. Start the dev server

Open a second terminal tab in CodeSandbox and run:

```bash
npm run dev
```

### 8. Configure your feature URL in Developer Center

In the [monday Developer Center](https://monday.com/developers/apps), open your app version, find the feature you want to test (Board View, Item View, etc.), and set its URL to:

```
https://YOUR_TUNNEL_URL.apps-tunnel.monday.app
```

Open the feature inside monday — the app will load from your CodeSandbox environment.

> Each person needs their own tunnel — tunnels are tied to individual monday accounts. Do not share a tunnel URL between participants.

---

## Running locally

### 1. Clone and install

```bash
git clone https://github.com/jackych-ops/kitchen-sink-v2-monday.git
cd kitchen-sink-v2-monday
npm install
```

Requires Node.js 18+ and the monday Apps CLI:

```bash
npm install -g @mondaycom/apps-cli
```

### 2. Authenticate

```bash
mapps init -t YOUR_API_TOKEN
```

Get your personal API token from the monday Developer Center under **API**.

### 3. Start the tunnel

```bash
mapps tunnel:create -p 8301
```

Copy the tunnel URL from the CLI output.

### 4. Update `vite.config.ts`

```ts
server: {
  port: 8301,
  allowedHosts: ["YOUR_TUNNEL_URL.apps-tunnel.monday.app"],
},
```

### 5. Start the dev server

In a separate terminal:

```bash
npm run dev
```

### 6. Set the feature URL in Developer Center

In [Developer Center](https://monday.com/developers/apps), open your app version, open the feature (Board View, Item View, etc.), and set its URL to your tunnel URL.

---

## Deploying to monday's CDN

When you want a persistent hosted build (no tunnel required):

```bash
npm run build
mapps code:push -c -d ./dist -i YOUR_APP_VERSION_ID
```

Find your App Version ID in the Developer Center under **App Versions**. After pushing, the CLI prints the CDN URL — update each feature's URL to that.

To make the app installable by others, go to **App Versions** in Developer Center and promote the version to live.

---

## Project structure

```
src/
  context/
    BoardDataContext.tsx   # pre-fetches board items, groups, and columns on load
    MondayContext.tsx      # wraps monday.get("context")
  components/
    ExampleShell.tsx       # shared wrapper: title, description, doc link, code snippet
    ItemSelect.tsx         # dropdown from board context; falls back to text input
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
    useApi.ts              # monday.api() wrapper with loading/error state
    useMondayContext.ts
```

---

## Key concepts

**Board data context** — `BoardDataContext` fetches up to 50 items, all groups, and all columns when the app loads in a board context. `ItemSelect` and `GroupSelect` use this to render real dropdowns automatically so you don't need to paste IDs manually.

**`boardId` availability** — `boardId` is present in context when the app runs as a Board View or Item View feature. It is not available in Dashboard Widgets or Workdoc Widgets. See the [context object docs](https://developer.monday.com/apps/docs/context) for the full shape per feature type.

**`monday.api()`** — all GraphQL calls go through the SDK's `api()` method, which injects the session token automatically. You do not need to manage auth tokens in client-side apps. See the [SDK docs](https://developer.monday.com/apps/docs/monday-sdk-js).

**Webhooks** — monday sends a `challenge` field in the first request to any new webhook URL. Your endpoint must respond with `{ challenge: <value> }` before the subscription activates. The Webhooks example uses [Make.com](https://make.com) as the receiver to handle this. See the [webhooks docs](https://developer.monday.com/apps/docs/webhooks-notifications).
