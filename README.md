# @local/dsh-multi-session

> **DeepSeek Harness (DSH) Plugin**: View, monitor, and compare multiple agent sessions side-by-side.

`@local/dsh-multi-session` implements **Approach 1** of the DSH plugin architecture by registering a native **Multi-Session** tab directly inside the conversation view slot (`conversation.view`). It allows developers to monitor multiple concurrent sessions, compare responses, observe background jobs, and switch focus instantly.

---

## ✨ Features

- 🪟 **Side-by-Side Multi-Session Grid**: Choose between **2-Split (Side-by-Side)**, **3-Split**, **4-Split**, **Auto-Grid**, or **List View**.
- 🟢 **Live Status Indicators**: Real-time status tracking for running agents, idle sessions, completed workflows, and user action prompts.
- ⚠️ **Action-Needed Alerts**: Instantly flags sessions waiting for user tool approvals, plan reviews, or input questions.
- ⚙️ **Background Job Monitor**: Live counter for running background tasks across each session.
- 📌 **Pin & Compare**: Pin key sessions to the top of your split view; pinned selections persist across reloads.
- 🔍 **Instant Search & Filters**: Filter by status (`Running`, `Action Needed`, `Done`, `All`) and search by title, session ID, workspace cwd, or agent preset.
- 🎯 **One-Click Session Focus**: Jump directly into any session's full chat context with one click.
- 🎨 **Native Theme Integration**: Uses DeepSeek Harness CSS design tokens (`--dsw-*`) to seamlessly match both dark and light modes.

---

## 🏗️ Architecture

DSH plugins use [Cordis](https://cordis.chat/) with a **Host (Node.js)** and **Client (Browser)** split:

- **Host (`src/index.ts`)**: Registers plugin metadata and manifest entries.
- **Client (`src/client.ts`)**: Injects into the `conversation.view` slot and mounts the `<MultiSessionView />` component inside the conversation column alongside the default `Chat` and `Trajectory` views.

```
┌────────────────────────────────────────────────────────────────────────┐
│ DeepSeek Harness Web UI                                                │
├───────────────┬────────────────────────────────────────────────────────┤
│ Sidebar       │ Conversation Area                                      │
│ ───────────── │ ┌────────┬────────────┬──────────────────────────────┐ │
│ Workspaces    │ │ [Chat] │ [Trajectory]│ [Multi-Session] (Plugin)    │ │
│ Sessions List │ ├────────┴────────────┴──────────────────────────────┤ │
│ Settings      │ │ ┌───────────────────┐ ┌───────────────────┐        │ │
│               │ │ │ Session A (🟢)    │ │ Session B (🟡)    │        │ │
│               │ │ │ Task: Refactor    │ │ Waiting: Approval │        │ │
│               │ │ └───────────────────┘ └───────────────────┘        │ │
│               │ └────────────────────────────────────────────────────┘ │
└───────────────┴────────────────────────────────────────────────────────┘
```

---

## 🚀 Installation & Usage

### 1. Build the Plugin

From this project directory:

```bash
npm install
npm run build
```

This compiles TypeScript source files from `src/` into `lib/`.

---

### 2. Enable in your DSH Profile

You can enable this plugin in your DSH web profile (`~/.dsh/profiles/web/`):

#### Method A: Direct File Reference (Recommended for local dev)

Add the plugin to your profile's `cordis.patch.yml` (`~/.dsh/profiles/web/cordis.patch.yml`):

```yaml
- id: multi-session
  name: '@local/dsh-multi-session'
```

And in `~/.dsh/profiles/web/package.json`, add the dependency:

```json
{
  "dependencies": {
    "@local/dsh-multi-session": "file:/path/to/dsh-multi-session"
  }
}
```

#### Method B: Run DSH with `--patch`

You can also launch DSH directly with this plugin overlay:

```bash
dsh web --patch /path/to/dsh-multi-session/cordis.patch.yml
```

---

### 3. Using the Multi-Session View

1. Start DeepSeek Harness (`dsh web`).
2. Open any session.
3. Look at the top conversation tab bar: next to **Chat** and **Trajectory**, click **Multi-Session**.
4. Use the toolbar to:
   - Switch layout to **2 Split (Side-by-Side)** or **3 Split**.
   - Filter active sessions by **Running** or **Action Needed**.
   - Pin sessions you want to monitor closely.
   - Click **Focus Session →** to jump into that session's chat view.

---

## 🛠️ Development

- `npm run build`: Compile TypeScript to `lib/`
- `npm run dev`: Compile and watch for changes during development
- `npm run typecheck`: Run TypeScript typechecking without emitting code

---

## 📄 License

MIT
