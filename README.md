# monday.com Kitchen Sink v2

A React + TypeScript app covering the monday.com Apps Framework — SDK, GraphQL API, and Webhooks. Each example is interactive and runs inside a monday board context.

**Docs**
- [Apps Framework overview](https://developer.monday.com/apps/docs/intro-to-monday-apps-framework)
- [Apps CLI reference](https://developer.monday.com/apps/docs/quickstart-view)
- [monday SDK (monday-sdk-js)](https://developer.monday.com/apps/docs/monday-sdk-js)
- [GraphQL API reference](https://developer.monday.com/api-reference/docs)
- [Context object](https://developer.monday.com/apps/docs/context)
- [Webhooks](https://developer.monday.com/apps/docs/webhooks-notifications)

---

## Using with CodeSandbox

If you don't have terminal access, CodeSandbox lets you run the full dev environment in the browser.

### 1. Open the repo in CodeSandbox

Go to [codesandbox.io](https://codesandbox.io), click **Import repository**, and paste:

```
https://github.com/jackych-ops/kitchen-sink-v2-monday
```

### 2. Get your monday API token

In monday.com, click your profile picture, go to **Developers**, then **API** in the left sidebar. Copy your personal API token.

### 3. Install the monday Apps CLI

Open a terminal in CodeSandbox and run:

```bash
npm install -g @mondaycom/apps-cli
```

### 4. Authenticate

```bash
mapps init -t YOUR_API_TOKEN
```

### 5. Start the tunnel

```bash
mapps tunnel:create -p 8301
```

The CLI prints a tunnel URL like `04bbfe077230.apps-tunnel.monday.app`. Copy it.

### 6. Update `vite.config.ts`

Replace the existing `allowedHosts` value with your tunnel URL:

```ts
server: {
  port: 8301,
  allowedHosts: ["YOUR_TUNNEL_URL.apps-tunnel.monday.app"],
},
```

### 7. Start the dev server

Open a second terminal tab and run:

```bash
npm run dev
```

### 8. Set the feature URL in Developer Center

In the [monday Developer Center](https://monday.com/developers/apps), open your app version, open the feature (Board View, Item View, etc.), and set its URL to:

```
https://YOUR_TUNNEL_URL.apps-tunnel.monday.app
```

Open the feature inside monday and the app will load from CodeSandbox.

> Tunnels are tied to individual monday accounts. Each person needs their own — don't share a tunnel URL.

---

## Running locally

Requires Node.js 18+ and the [monday Apps CLI](https://developer.monday.com/apps/docs/quickstart-view).

```bash
npm install -g @mondaycom/apps-cli
```

### 1. Clone and install

```bash
git clone https://github.com/jackych-ops/kitchen-sink-v2-monday.git
cd kitchen-sink-v2-monday
npm install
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

Copy the tunnel URL from the output.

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

In the [monday Developer Center](https://monday.com/developers/apps), open your app version, open the feature, and set its URL to your tunnel URL.

---

## Deploying to monday's CDN

To push a static build to monday's CDN (no tunnel needed after this):

```bash
npm run build
mapps code:push -c -d ./dist -i YOUR_APP_VERSION_ID
```

Your App Version ID is in the Developer Center under **App Versions**. The CLI prints the CDN URL after pushing — update each feature's URL to that.

To share the app with others, go to **App Versions** and promote the version to live.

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

## How it works

**Board data context** — `BoardDataContext` fetches up to 50 items, all groups, and all columns when the app loads in a board context. `ItemSelect` and `GroupSelect` use this data to render dropdowns so you don't need to paste IDs manually while testing.

**`boardId` in context** — `boardId` is only available when the app runs as a Board View or Item View feature. It's not present in Dashboard Widgets or Workdoc Widgets. See the [context object docs](https://developer.monday.com/apps/docs/context) for the full shape per feature type.

**`monday.api()`** — all GraphQL calls go through the SDK's `api()` method, which injects the session token automatically. No token management needed in client-side apps. See the [SDK docs](https://developer.monday.com/apps/docs/monday-sdk-js).

**Webhooks** — when you register a new webhook, monday sends an initial POST with a `challenge` field. Your endpoint needs to respond with `{ challenge: <value> }` before the subscription is activated. The Webhooks example uses [Make.com](https://make.com) as the receiver. See the [webhooks docs](https://developer.monday.com/apps/docs/webhooks-notifications).
