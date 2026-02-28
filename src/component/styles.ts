export const EDITOR_STYLES = `
:host {
  display: block;
  width: 100%;
  height: 100%;
  font-family: var(--font-ui);
  --font-ui: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-body: "Instrument Serif", Georgia, serif;
  --font-mono: "JetBrains Mono", "Fira Code", monospace;
  --radius: 6px;
  --radius-sm: 4px;
  --shadow-sm: 0 1px 3px rgba(0,0,0,.08);
  --shadow-md: 0 4px 16px rgba(0,0,0,.12);
  --shadow-lg: 0 8px 32px rgba(0,0,0,.2);
  --transition: 150ms ease;
}

:host([theme="dark"]), .theme-dark {
  --bg: #0f0f10;
  --bg-raised: #18181b;
  --bg-elevated: #1e1e22;
  --bg-input: #27272a;
  --bg-hover: #2a2a2e;
  --bg-active: #3f3f46;
  --border: #2e2e33;
  --border-focus: #6366f1;
  --fg: #fafafa;
  --fg-muted: #a1a1aa;
  --fg-dim: #71717a;
  --accent: #818cf8;
  --accent-hover: #6366f1;
  --danger: #ef4444;
  --success: #22c55e;
  --warning: #f59e0b;
  --scrollbar: #3f3f46;
  --scrollbar-hover: #52525b;
}

:host([theme="light"]), .theme-light {
  --bg: #ffffff;
  --bg-raised: #f9fafb;
  --bg-elevated: #f3f4f6;
  --bg-input: #f3f4f6;
  --bg-hover: #e5e7eb;
  --bg-active: #d1d5db;
  --border: #e5e7eb;
  --border-focus: #6366f1;
  --fg: #111827;
  --fg-muted: #6b7280;
  --fg-dim: #9ca3af;
  --accent: #6366f1;
  --accent-hover: #4f46e5;
  --danger: #ef4444;
  --success: #16a34a;
  --warning: #d97706;
  --scrollbar: #d1d5db;
  --scrollbar-hover: #9ca3af;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* ── Layout ──────────────────────────────────────────── */

.editor-shell {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font-ui);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow: hidden;
  position: relative;
}

/* ── TopBar ──────────────────────────────────────────── */

.topbar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 52px;
  padding: 0 16px;
  background: var(--bg-raised);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
  z-index: 10;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.title-input {
  flex: 1;
  min-width: 0;
  background: none;
  border: none;
  outline: none;
  color: var(--fg);
  font-size: 15px;
  font-weight: 600;
  font-family: var(--font-ui);
  letter-spacing: -0.01em;
}

.title-input::placeholder { color: var(--fg-dim); }

.topbar-stat {
  font-size: 11px;
  color: var(--fg-dim);
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 4px;
}

.save-status {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: var(--fg-dim);
  white-space: nowrap;
}

.save-status .saved { color: var(--success); }
.save-status .saving { color: var(--warning); }
.save-status .error { color: var(--danger); }

.status-dropdown {
  position: relative;
  display: inline-flex;
}

.status-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 12px;
  font-weight: 500;
  font-family: var(--font-ui);
  cursor: pointer;
  transition: all var(--transition);
}

.status-btn:hover { background: var(--bg-hover); }

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.status-dot.draft { background: var(--fg-dim); }
.status-dot.published { background: var(--success); }
.status-dot.scheduled { background: var(--accent); }

.status-menu {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  background: var(--bg-raised);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-md);
  z-index: 100;
  min-width: 140px;
  overflow: hidden;
}

.status-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 12px;
  background: none;
  border: none;
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  cursor: pointer;
  transition: background var(--transition);
}

.status-menu-item:hover { background: var(--bg-hover); }

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: none;
  border: none;
  border-radius: var(--radius-sm);
  color: var(--fg-muted);
  cursor: pointer;
  transition: all var(--transition);
}

.icon-btn:hover { background: var(--bg-hover); color: var(--fg); }

/* ── Toolbar ─────────────────────────────────────────── */

.toolbar {
  display: flex;
  flex-direction: column;
  gap: 0;
  background: var(--bg-raised);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
  z-index: 9;
}

.tb-row {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px 12px;
  flex-wrap: wrap;
}

.tb-row:first-child {
  border-bottom: 1px solid var(--border);
}

.tb-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background: none;
  border: none;
  border-radius: var(--radius-sm);
  color: var(--fg-muted);
  cursor: pointer;
  transition: all var(--transition);
  flex-shrink: 0;
}

.tb-btn:hover { background: var(--bg-hover); color: var(--fg); }
.tb-btn.active { background: var(--accent); color: #fff; }
.tb-sep { width: 1px; height: 20px; background: var(--border); margin: 0 4px; flex-shrink: 0; }

/* Toolbar dropdowns */
.tb-dropdown {
  position: relative;
  display: inline-flex;
}

.tb-dropdown-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 30px;
  padding: 0 8px;
  background: none;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 12px;
  font-family: var(--font-ui);
  cursor: pointer;
  transition: all var(--transition);
  white-space: nowrap;
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tb-dropdown-btn:hover { background: var(--bg-hover); }

.tb-dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  background: var(--bg-raised);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-md);
  z-index: 100;
  min-width: 160px;
  max-height: 280px;
  overflow-y: auto;
  padding: 4px;
}

.dropdown-item {
  display: block;
  width: 100%;
  padding: 6px 10px;
  background: none;
  border: none;
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  cursor: pointer;
  text-align: left;
  transition: background var(--transition);
  white-space: nowrap;
}

.dropdown-item:hover { background: var(--bg-hover); }
.dropdown-item.active { background: var(--accent); color: #fff; }

/* Color picker */
.color-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 3px;
  padding: 8px;
  min-width: 200px;
}

.color-swatch {
  width: 22px;
  height: 22px;
  border-radius: 3px;
  border: 1px solid var(--border);
  cursor: pointer;
  transition: transform var(--transition);
}

.color-swatch:hover { transform: scale(1.2); }

/* ── Editor Body ─────────────────────────────────────── */

.editor-body {
  display: flex;
  flex: 1;
  overflow: hidden;
  position: relative;
}

.editor-body.split {
  display: flex;
}

.editor-pane {
  flex: 1;
  overflow-y: auto;
  position: relative;
}

.editor-pane.visual {
  position: relative;
}

.editor-pane.code {
  border-left: 1px solid var(--border);
}

.editor-content {
  max-width: 740px;
  margin: 0 auto;
  padding: 40px;
  font-family: var(--font-body);
  font-size: 18px;
  line-height: 1.75;
  color: var(--fg);
  outline: none;
  min-height: 300px;
}

.editor-content:empty::before {
  content: attr(data-placeholder);
  color: var(--fg-dim);
  pointer-events: none;
  font-style: italic;
}

/* Editor content typography */
.editor-content h1 {
  font-size: 2.25em;
  font-weight: 700;
  line-height: 1.2;
  margin: 1.5em 0 0.5em;
  letter-spacing: -0.025em;
  color: var(--fg);
}

.editor-content h2 {
  font-size: 1.75em;
  font-weight: 600;
  line-height: 1.25;
  margin: 1.25em 0 0.5em;
  letter-spacing: -0.02em;
  color: var(--fg);
}

.editor-content h3 {
  font-size: 1.375em;
  font-weight: 600;
  line-height: 1.3;
  margin: 1em 0 0.4em;
  color: var(--fg);
}

.editor-content h4 {
  font-size: 1.125em;
  font-weight: 600;
  line-height: 1.4;
  margin: 1em 0 0.4em;
  color: var(--fg);
}

.editor-content p {
  margin: 0.75em 0;
}

.editor-content blockquote {
  border-left: 4px solid var(--accent);
  margin: 1em 0;
  padding: 0.75em 1.25em;
  font-style: italic;
  color: var(--fg-muted);
  background: var(--bg-elevated);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.editor-content pre {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px 20px;
  margin: 1em 0;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.6;
  color: var(--fg);
}

.editor-content pre code {
  background: none;
  padding: 0;
  border: none;
  border-radius: 0;
  font-size: inherit;
  color: inherit;
}

.editor-content code {
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: 3px;
  padding: 2px 6px;
  font-family: var(--font-mono);
  font-size: 0.875em;
  color: var(--accent);
}

.editor-content ul, .editor-content ol {
  margin: 0.75em 0;
  padding-left: 1.5em;
}

.editor-content li {
  margin: 0.25em 0;
}

.editor-content table {
  width: 100%;
  border-collapse: collapse;
  margin: 1em 0;
  font-size: 15px;
}

.editor-content table th,
.editor-content table td {
  border: 1px solid var(--border);
  padding: 8px 12px;
  text-align: left;
}

.editor-content table th {
  background: var(--bg-elevated);
  font-weight: 600;
  font-family: var(--font-ui);
  font-size: 13px;
  color: var(--fg-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.editor-content figure {
  margin: 1.5em 0;
}

.editor-content figure img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  cursor: pointer;
}

.editor-content figure img:hover {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.editor-content figcaption {
  font-size: 13px;
  color: var(--fg-dim);
  text-align: center;
  margin-top: 8px;
  font-style: italic;
  font-family: var(--font-ui);
}

.editor-content hr {
  border: none;
  height: 1px;
  background: var(--border);
  margin: 2em 0;
}

.editor-content a {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.editor-content a:hover {
  color: var(--accent-hover);
}

.editor-content mark {
  background: #fef08a;
  color: #1a1a1a;
  padding: 1px 4px;
  border-radius: 2px;
}

.editor-content ::selection {
  background: rgba(99, 102, 241, 0.3);
}

/* Callouts */
.editor-content .callout {
  display: flex;
  gap: 10px;
  padding: 14px 16px;
  margin: 1em 0;
  border-radius: var(--radius);
  border-left: 4px solid;
  font-size: 15px;
  font-family: var(--font-ui);
  line-height: 1.5;
}

.editor-content .callout-info {
  background: rgba(59, 130, 246, 0.08);
  border-left-color: #3b82f6;
  color: var(--fg);
}

.editor-content .callout-warning {
  background: rgba(245, 158, 11, 0.08);
  border-left-color: #f59e0b;
  color: var(--fg);
}

.editor-content .callout-success {
  background: rgba(34, 197, 94, 0.08);
  border-left-color: #22c55e;
  color: var(--fg);
}

/* Code view */
.code-view {
  width: 100%;
  height: 100%;
  background: var(--bg);
  color: var(--fg);
  border: none;
  outline: none;
  resize: none;
  padding: 24px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.6;
  tab-size: 2;
}

/* ── Slash Menu ──────────────────────────────────────── */

.slash-menu {
  position: absolute;
  z-index: 200;
  background: var(--bg-raised);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-lg);
  width: 260px;
  max-height: 340px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.slash-search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--border);
  color: var(--fg-dim);
}

.slash-input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
}

.slash-input::placeholder { color: var(--fg-dim); }

.slash-list {
  overflow-y: auto;
  padding: 4px;
}

.slash-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  background: none;
  border: none;
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  cursor: pointer;
  text-align: left;
  transition: background var(--transition);
}

.slash-item:hover, .slash-item.active { background: var(--bg-hover); }

.slash-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--bg-input);
  border-radius: var(--radius-sm);
  color: var(--fg-muted);
  flex-shrink: 0;
}

.slash-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.slash-label {
  font-weight: 500;
  font-size: 13px;
  color: var(--fg);
}

.slash-desc {
  font-size: 11px;
  color: var(--fg-dim);
}

.slash-empty {
  padding: 16px;
  text-align: center;
  color: var(--fg-dim);
  font-size: 13px;
}

/* ── Link Editor ─────────────────────────────────────── */

.link-editor {
  position: absolute;
  z-index: 200;
  background: var(--bg-raised);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-md);
  padding: 8px;
  min-width: 300px;
}

.link-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.link-input {
  flex: 1;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  padding: 7px 10px;
  outline: none;
  transition: border-color var(--transition);
}

.link-input:focus { border-color: var(--border-focus); }
.link-input::placeholder { color: var(--fg-dim); }

.link-apply {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background: var(--accent);
  border: none;
  border-radius: var(--radius-sm);
  color: #fff;
  cursor: pointer;
  transition: background var(--transition);
}

.link-apply:hover { background: var(--accent-hover); }

.link-unlink {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background: none;
  border: 1px solid var(--danger);
  border-radius: var(--radius-sm);
  color: var(--danger);
  cursor: pointer;
  transition: all var(--transition);
}

.link-unlink:hover { background: var(--danger); color: #fff; }

/* ── Image Panel ─────────────────────────────────────── */

.image-panel {
  position: absolute;
  z-index: 200;
  top: 0;
  right: 0;
  width: 320px;
  height: 100%;
  background: var(--bg-raised);
  border-left: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.ip-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.ip-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--fg);
}

.ip-body {
  flex: 1;
  overflow-y: auto;
  padding: 0;
}

.ip-section {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid var(--border);
}

.ip-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--fg-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: flex;
  align-items: center;
  gap: 6px;
}

.ip-input {
  width: 100%;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  padding: 8px 10px;
  outline: none;
  transition: border-color var(--transition);
}

.ip-input:focus { border-color: var(--border-focus); }
.ip-input::placeholder { color: var(--fg-dim); }

.ip-textarea {
  width: 100%;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  padding: 8px 10px;
  outline: none;
  resize: vertical;
  line-height: 1.5;
  min-height: 60px;
  transition: border-color var(--transition);
}

.ip-textarea:focus { border-color: var(--border-focus); }
.ip-textarea::placeholder { color: var(--fg-dim); }

.ip-align-row, .ip-size-row {
  display: flex;
  gap: 4px;
}

.ip-align-btn, .ip-size-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 7px 6px;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg-muted);
  font-size: 12px;
  font-family: var(--font-ui);
  cursor: pointer;
  transition: all var(--transition);
}

.ip-align-btn:hover, .ip-size-btn:hover { background: var(--bg-hover); }
.ip-align-btn.active, .ip-size-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }

.ip-seo {
  margin-top: 8px;
  padding: 10px;
  background: var(--bg-input);
  border-radius: var(--radius-sm);
}

.ip-seo-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--fg);
  margin-bottom: 6px;
}

.seo-check {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  padding: 2px 0;
  color: var(--fg-muted);
}

.seo-check .pass { color: var(--success); }
.seo-check .warn { color: var(--warning); }

.ip-footer {
  display: flex;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid var(--border);
  flex-shrink: 0;
}

.ip-save {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
  padding: 8px;
  border-radius: var(--radius-sm);
  background: var(--accent);
  border: none;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  font-family: var(--font-ui);
  cursor: pointer;
  justify-content: center;
  transition: background var(--transition);
}

.ip-save:hover { background: var(--accent-hover); }

.ip-delete {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  background: none;
  border: 1px solid var(--danger);
  color: var(--danger);
  font-size: 13px;
  font-weight: 500;
  font-family: var(--font-ui);
  cursor: pointer;
  transition: all var(--transition);
}

.ip-delete:hover { background: var(--danger); color: #fff; }

/* ── Sidebar ─────────────────────────────────────────── */

.sidebar {
  width: 340px;
  flex-shrink: 0;
  overflow-y: auto;
  background: var(--bg-raised);
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
}

.sb-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.sb-header-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--fg);
  letter-spacing: -0.01em;
}

.sb-tabs {
  display: flex;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
  padding: 0 20px;
  gap: 4px;
}

.sb-tab {
  padding: 11px 16px;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--fg-dim);
  font-size: 13px;
  font-weight: 500;
  font-family: var(--font-ui);
  cursor: pointer;
  transition: all var(--transition);
}

.sb-tab:hover { color: var(--fg-muted); }
.sb-tab.active { color: var(--accent); border-bottom-color: var(--accent); font-weight: 600; }

.sb-body {
  padding: 8px 0;
  flex: 1;
  overflow-y: auto;
}

.sb-section {
  padding: 12px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-bottom: 1px solid var(--border);
}

.sb-section:last-child { border-bottom: none; }

.sb-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: var(--fg-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.sb-input {
  width: 100%;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  padding: 9px 12px;
  outline: none;
  transition: border-color var(--transition);
}

.sb-input:focus { border-color: var(--border-focus); }
.sb-input::placeholder { color: var(--fg-dim); }

.sb-textarea {
  width: 100%;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  padding: 9px 12px;
  outline: none;
  resize: vertical;
  line-height: 1.5;
  transition: border-color var(--transition);
}

.sb-textarea:focus { border-color: var(--border-focus); }
.sb-textarea::placeholder { color: var(--fg-dim); }

.sb-select {
  width: 100%;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  padding: 9px 12px;
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2371717a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
}

.sb-slug {
  display: flex;
  align-items: center;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.sb-slug-prefix {
  padding: 9px 0 9px 12px;
  font-size: 13px;
  color: var(--fg-dim);
  white-space: nowrap;
  user-select: none;
}

.sb-slug-input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  padding: 9px 12px 9px 2px;
}

.sb-slug-input::placeholder { color: var(--fg-dim); }

.sb-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.sb-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 99px;
  padding: 4px 10px 4px 12px;
  font-size: 12px;
  color: var(--accent);
  font-weight: 500;
}

.sb-tag button {
  background: none;
  border: none;
  color: var(--accent);
  cursor: pointer;
  display: flex;
  opacity: 0.6;
  transition: opacity var(--transition);
}

.sb-tag button:hover { opacity: 1; }

.sb-tag-add {
  display: flex;
  align-items: center;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.sb-tag-add input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  color: var(--fg);
  font-size: 13px;
  font-family: var(--font-ui);
  padding: 8px 12px;
}

.sb-tag-add input::placeholder { color: var(--fg-dim); }

.sb-tag-add button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: none;
  border: none;
  border-left: 1px solid var(--border);
  color: var(--fg-dim);
  cursor: pointer;
  transition: all var(--transition);
}

.sb-tag-add button:hover { color: var(--accent); background: var(--bg-hover); }

.sb-char-count {
  font-size: 11px;
  color: var(--fg-dim);
  text-align: right;
  margin-top: -4px;
}

.sb-meta-bar {
  width: 100%;
  height: 3px;
  background: var(--bg-input);
  border-radius: 2px;
  overflow: hidden;
  margin-top: -2px;
}

.sb-meta-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.3s ease, background 0.3s ease;
}

.sb-upload-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px 16px;
  border: 2px dashed var(--border);
  border-radius: var(--radius);
  color: var(--fg-dim);
  font-size: 13px;
  font-weight: 500;
  font-family: var(--font-ui);
  cursor: pointer;
  background: none;
  width: 100%;
  transition: all var(--transition);
}

.sb-upload-btn:hover { border-color: var(--accent); color: var(--accent); background: rgba(99,102,241,0.04); }

.sb-featured {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sb-featured img {
  width: 100%;
  border-radius: var(--radius);
  aspect-ratio: 16/9;
  object-fit: cover;
}

.sb-feat-remove {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: none;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--fg-muted);
  font-size: 12px;
  font-family: var(--font-ui);
  padding: 7px 10px;
  cursor: pointer;
  width: 100%;
  transition: all var(--transition);
}

.sb-feat-remove:hover { border-color: var(--danger); color: var(--danger); }

.seo-preview {
  background: var(--bg-input);
  border-radius: var(--radius);
  padding: 16px;
  border: 1px solid var(--border);
}

.seo-url {
  font-size: 12px;
  color: var(--fg-dim);
  margin-bottom: 4px;
  letter-spacing: 0.01em;
}

.seo-title {
  font-size: 18px;
  font-weight: 400;
  color: #8ab4f8;
  margin-bottom: 6px;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

:host([theme="light"]) .seo-title { color: #1a0dab; }

.seo-desc {
  font-size: 13px;
  color: var(--fg-muted);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ── Status Bar ──────────────────────────────────────── */

.statusbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 32px;
  padding: 0 12px;
  background: var(--bg-raised);
  border-top: 1px solid var(--border);
  flex-shrink: 0;
}

.sb-left, .sb-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sb-info {
  font-size: 11px;
  color: var(--fg-dim);
}

.sb-mode {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  background: none;
  border: none;
  color: var(--fg-dim);
  font-size: 11px;
  font-family: var(--font-ui);
  cursor: pointer;
  transition: all var(--transition);
}

.sb-mode:hover { color: var(--fg-muted); background: var(--bg-hover); }
.sb-mode.active { color: var(--accent); background: rgba(99,102,241,0.1); }

/* ── Animations ──────────────────────────────────────── */

@keyframes spin {
  to { transform: rotate(360deg); }
}

.spin { animation: spin 1s linear infinite; }

/* ── Scrollbar ───────────────────────────────────────── */

::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--scrollbar); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--scrollbar-hover); }

::selection { background: rgba(99, 102, 241, 0.3); }

/* ── Hidden ──────────────────────────────────────────── */
.hidden { display: none !important; }
`;
