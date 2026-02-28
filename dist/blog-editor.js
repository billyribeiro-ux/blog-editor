const L = `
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
`, y = [
  { label: "Default Serif", value: "'Instrument Serif', Georgia, serif" },
  { label: "DM Sans", value: "'DM Sans', sans-serif" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "EB Garamond", value: "'EB Garamond', Garamond, serif" },
  { label: "Lora", value: "'Lora', serif" },
  { label: "Merriweather", value: "'Merriweather', serif" },
  { label: "Playfair Display", value: "'Playfair Display', serif" },
  { label: "Inter", value: "'Inter', sans-serif" },
  { label: "Open Sans", value: "'Open Sans', sans-serif" },
  { label: "Roboto", value: "'Roboto', sans-serif" },
  { label: "JetBrains Mono", value: "'JetBrains Mono', monospace" },
  { label: "Source Code Pro", value: "'Source Code Pro', monospace" }
], w = [
  { label: "12", value: "1" },
  { label: "14", value: "2" },
  { label: "16", value: "3" },
  { label: "18", value: "4" },
  { label: "24", value: "5" },
  { label: "32", value: "6" },
  { label: "48", value: "7" }
], C = [
  "#000000",
  "#434343",
  "#666666",
  "#999999",
  "#B7B7B7",
  "#CCCCCC",
  "#D9D9D9",
  "#FFFFFF",
  "#980000",
  "#FF0000",
  "#FF9900",
  "#FFFF00",
  "#00FF00",
  "#00FFFF",
  "#4A86E8",
  "#0000FF",
  "#9900FF",
  "#FF00FF",
  "#E6B8AF",
  "#F4CCCC",
  "#FCE5CD",
  "#FFF2CC",
  "#D9EAD3",
  "#D0E0E3"
];
function M() {
  const i = /* @__PURE__ */ new Date();
  return {
    id: crypto.randomUUID(),
    title: "",
    slug: "",
    content: "",
    status: "draft",
    category: "",
    tags: [],
    featuredImage: null,
    excerpt: "",
    publishDate: null,
    visibility: "public",
    createdAt: i,
    updatedAt: i,
    metaTitle: "",
    metaDescription: ""
  };
}
function f() {
  return {
    isBold: !1,
    isItalic: !1,
    isUnderline: !1,
    isStrikethrough: !1,
    isCode: !1,
    isHighlight: !1,
    isSuperscript: !1,
    isSubscript: !1,
    isLink: !1,
    linkUrl: null,
    blockType: "paragraph",
    textAlign: "left",
    hasSelection: !1
  };
}
function E() {
  return {
    alt: "",
    title: "",
    caption: "",
    description: "",
    align: "center",
    size: 100,
    linkUrl: ""
  };
}
function $(i) {
  return {
    document: M(),
    selection: f(),
    viewMode: "visual",
    saveState: "idle",
    lastSaved: null,
    sidebarOpen: !1,
    sidebarTab: "general",
    theme: i?.theme ?? "dark",
    wordCount: 0,
    charCount: 0,
    readingTime: 0,
    slashMenuOpen: !1,
    slashMenuPosition: { x: 0, y: 0 },
    slashMenuFilter: "",
    linkEditorOpen: !1,
    linkEditorPosition: { x: 0, y: 0 },
    imagePanelOpen: !1,
    selectedImage: null,
    imageSeoData: E()
  };
}
function m(i) {
  return i.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-").replace(/^-+|-+$/g, "").substring(0, 80);
}
function Z(i) {
  const e = document.createElement("div");
  return e.innerHTML = i, (e.textContent || "").trim().split(/\s+/).filter(Boolean).length;
}
function I(i) {
  const e = document.createElement("div");
  return e.innerHTML = i, (e.textContent || "").length;
}
function R(i) {
  return Math.max(1, Math.ceil(i / 238));
}
const z = 80, D = 350;
class V {
  undoStack = [];
  redoStack = [];
  debounceTimer = null;
  isComposing = !1;
  lastSnapshot = "";
  setComposing(e) {
    this.isComposing = e;
  }
  snapshot(e) {
    this.isComposing || e !== this.lastSnapshot && (this.debounceTimer !== null && clearTimeout(this.debounceTimer), this.debounceTimer = setTimeout(() => {
      this.pushEntry(e), this.debounceTimer = null;
    }, D));
  }
  forceSnapshot(e) {
    this.debounceTimer !== null && (clearTimeout(this.debounceTimer), this.debounceTimer = null), this.pushEntry(e);
  }
  pushEntry(e) {
    e !== this.lastSnapshot && (this.undoStack.push({ html: e, timestamp: Date.now() }), this.undoStack.length > z && this.undoStack.shift(), this.redoStack = [], this.lastSnapshot = e);
  }
  undo(e) {
    if (this.undoStack.length === 0) return null;
    e !== this.lastSnapshot && this.redoStack.push({ html: e, timestamp: Date.now() });
    const t = this.undoStack.pop();
    if (!t) return null;
    this.redoStack.push({ html: t.html, timestamp: t.timestamp }), this.lastSnapshot = t.html;
    const a = this.undoStack.length > 0 ? this.undoStack[this.undoStack.length - 1].html : "";
    return this.lastSnapshot = a, a;
  }
  redo() {
    if (this.redoStack.length === 0) return null;
    const e = this.redoStack.pop();
    return e ? (this.undoStack.push({ html: e.html, timestamp: e.timestamp }), this.lastSnapshot = e.html, e.html) : null;
  }
  canUndo() {
    return this.undoStack.length > 0;
  }
  canRedo() {
    return this.redoStack.length > 0;
  }
  clear() {
    this.undoStack = [], this.redoStack = [], this.lastSnapshot = "", this.debounceTimer !== null && (clearTimeout(this.debounceTimer), this.debounceTimer = null);
  }
  initialize(e) {
    this.clear(), this.lastSnapshot = e, this.undoStack.push({ html: e, timestamp: Date.now() });
  }
}
const N = [
  { pattern: /^####\s$/, blockType: "h4", removeChars: 5 },
  { pattern: /^###\s$/, blockType: "h3", removeChars: 4 },
  { pattern: /^##\s$/, blockType: "h2", removeChars: 3 },
  { pattern: /^#\s$/, blockType: "h1", removeChars: 2 },
  { pattern: /^>\s$/, blockType: "blockquote", removeChars: 2 },
  { pattern: /^[-*]\s$/, blockType: "ul", removeChars: 2 },
  { pattern: /^1\.\s$/, blockType: "ol", removeChars: 3 },
  { pattern: /^---$/, blockType: "hr", removeChars: 3 },
  { pattern: /^```$/, blockType: "code", removeChars: 3 }
];
function B(i) {
  for (const e of N)
    if (e.pattern.test(i))
      return { blockType: e.blockType, removeChars: e.removeChars };
  return null;
}
function O(i, e, t) {
  const a = F(i);
  if (!a || !a.rangeCount) return;
  const s = a.getRangeAt(0).startContainer;
  if (s.nodeType === Node.TEXT_NODE && s.textContent) {
    const o = s.textContent;
    s.textContent = o.substring(e.removeChars);
    const d = document.createRange();
    d.setStart(s, 0), d.collapse(!0), a.removeAllRanges(), a.addRange(d);
  }
  switch (e.blockType) {
    case "h1":
      t("formatBlock", "H1");
      break;
    case "h2":
      t("formatBlock", "H2");
      break;
    case "h3":
      t("formatBlock", "H3");
      break;
    case "h4":
      t("formatBlock", "H4");
      break;
    case "blockquote":
      t("formatBlock", "BLOCKQUOTE");
      break;
    case "ul":
      t("insertUnorderedList");
      break;
    case "ol":
      t("insertOrderedList");
      break;
    case "hr": {
      const o = s.parentNode;
      if (o && o.parentNode) {
        const d = document.createElement("hr"), l = document.createElement("p");
        l.innerHTML = "<br>", o.parentNode.insertBefore(d, o), o.parentNode.insertBefore(l, o.nextSibling), o.parentNode.removeChild(o);
        const c = document.createRange();
        c.setStart(l, 0), c.collapse(!0), a.removeAllRanges(), a.addRange(c);
      }
      break;
    }
    case "code": {
      const o = s.parentNode;
      if (o && o.parentNode) {
        const d = document.createElement("pre"), l = document.createElement("code");
        l.innerHTML = "<br>", d.appendChild(l), o.parentNode.replaceChild(d, o);
        const c = document.createRange();
        c.setStart(l, 0), c.collapse(!0), a.removeAllRanges(), a.addRange(c);
      }
      break;
    }
  }
}
function F(i) {
  return typeof i.getSelection == "function" ? i.getSelection() : document.getSelection();
}
const q = [
  { key: "b", meta: !0, action: "bold" },
  { key: "i", meta: !0, action: "italic" },
  { key: "u", meta: !0, action: "underline" },
  { key: "k", meta: !0, action: "link" },
  { key: "z", meta: !0, action: "undo" },
  { key: "z", meta: !0, shift: !0, action: "redo" },
  { key: "s", meta: !0, action: "save" },
  { key: "s", meta: !0, shift: !0, action: "savePublish" },
  { key: "e", meta: !0, action: "inlineCode" },
  { key: "l", meta: !0, action: "alignLeft" },
  { key: "r", meta: !0, action: "alignRight" },
  { key: "j", meta: !0, action: "alignJustify" },
  { key: "]", meta: !0, action: "indent" },
  { key: "[", meta: !0, action: "outdent" },
  { key: "m", meta: !0, shift: !0, action: "highlight" },
  { key: "h", meta: !0, shift: !0, action: "strikethrough" },
  { key: "7", meta: !0, shift: !0, action: "orderedList" },
  { key: "8", meta: !0, shift: !0, action: "unorderedList" }
];
function P(i) {
  const e = i.metaKey || i.ctrlKey, t = i.shiftKey;
  for (const a of q)
    if (a.key === i.key.toLowerCase() && !(a.meta && !e) && !(!a.meta && e) && !(a.shift && !t) && !(!a.shift && t) && !(a.alt && !i.altKey))
      return a.action;
  return null;
}
function U(i, e) {
  if (i.key !== "Tab" || !e) return !1;
  let t = e;
  for (; t; ) {
    if (t instanceof HTMLElement) {
      const a = t.tagName.toLowerCase();
      if (a === "pre" || a === "code") return !0;
    }
    t = t.parentNode;
  }
  return !1;
}
function j(i, e) {
  i.preventDefault();
  const t = G(e);
  if (!t || !t.rangeCount) return;
  const a = t.getRangeAt(0);
  if (i.shiftKey) {
    if (a.startContainer.nodeType === Node.TEXT_NODE) {
      const n = a.startContainer.textContent || "", s = a.startOffset;
      if (s >= 2 && n.substring(s - 2, s) === "  ") {
        a.startContainer.textContent = n.substring(0, s - 2) + n.substring(s);
        const o = document.createRange();
        o.setStart(a.startContainer, s - 2), o.collapse(!0), t.removeAllRanges(), t.addRange(o);
      }
    }
  } else {
    const n = document.createTextNode("  ");
    a.deleteContents(), a.insertNode(n);
    const s = document.createRange();
    s.setStartAfter(n), s.collapse(!0), t.removeAllRanges(), t.addRange(s);
  }
}
function G(i) {
  return typeof i.getSelection == "function" ? i.getSelection() : document.getSelection();
}
class _ {
  editorEl = null;
  shadowRoot;
  history;
  isComposing = !1;
  changeCallbacks = [];
  selectionState = f();
  onLinkTrigger = null;
  onSlashTrigger = null;
  onSlashClose = null;
  onSave = null;
  onSavePublish = null;
  onImageClick = null;
  constructor(e) {
    this.shadowRoot = e, this.history = new V();
  }
  attach(e) {
    this.editorEl = e, this.bindEvents(), this.history.initialize(e.innerHTML);
  }
  detach() {
    this.editorEl = null, this.changeCallbacks = [];
  }
  onChange(e) {
    this.changeCallbacks.push(e);
  }
  emitChange() {
    for (const e of this.changeCallbacks)
      e();
  }
  getHTML() {
    return this.editorEl?.innerHTML ?? "";
  }
  setHTML(e) {
    this.editorEl && (this.editorEl.innerHTML = e, this.snapshot(), this.emitChange());
  }
  focus() {
    this.editorEl?.focus();
  }
  getSelection() {
    return { ...this.selectionState };
  }
  // ── Selection ──────────────────────────────────────────────────────
  getSel() {
    const e = this.shadowRoot;
    return typeof e.getSelection == "function" ? e.getSelection() : document.getSelection();
  }
  execCmd(e, t) {
    document.execCommand(e, !1, t);
  }
  updateSelectionState() {
    const e = this.getSel();
    if (!e || e.rangeCount === 0) {
      this.selectionState = f();
      return;
    }
    const a = e.getRangeAt(0).commonAncestorContainer;
    this.editorEl && !this.editorEl.contains(a) || (this.selectionState = {
      isBold: document.queryCommandState("bold"),
      isItalic: document.queryCommandState("italic"),
      isUnderline: document.queryCommandState("underline"),
      isStrikethrough: document.queryCommandState("strikethrough"),
      isCode: this.isInlineTag(a, "CODE"),
      isHighlight: this.isInlineTag(a, "MARK"),
      isSuperscript: document.queryCommandState("superscript"),
      isSubscript: document.queryCommandState("subscript"),
      isLink: this.isInsideTag(a, "A"),
      linkUrl: this.getLinkUrl(a),
      blockType: this.detectBlockType(a),
      textAlign: this.detectTextAlign(a),
      hasSelection: !e.isCollapsed
    });
  }
  isInlineTag(e, t) {
    let a = e;
    for (; a && a !== this.editorEl; ) {
      if (a instanceof HTMLElement && a.tagName === t) return !0;
      a = a.parentNode;
    }
    return !1;
  }
  isInsideTag(e, t) {
    let a = e;
    for (; a && a !== this.editorEl; ) {
      if (a instanceof HTMLElement && a.tagName === t) return !0;
      a = a.parentNode;
    }
    return !1;
  }
  getLinkUrl(e) {
    let t = e;
    for (; t && t !== this.editorEl; ) {
      if (t instanceof HTMLAnchorElement) return t.href;
      t = t.parentNode;
    }
    return null;
  }
  detectBlockType(e) {
    let t = e;
    for (; t && t !== this.editorEl; ) {
      if (t instanceof HTMLElement) {
        switch (t.tagName) {
          case "H1":
            return "h1";
          case "H2":
            return "h2";
          case "H3":
            return "h3";
          case "H4":
            return "h4";
          case "BLOCKQUOTE":
            return "blockquote";
          case "PRE":
            return "code";
          case "UL":
            return "ul";
          case "OL":
            return "ol";
          case "HR":
            return "hr";
        }
        if (t.classList.contains("callout-info")) return "callout-info";
        if (t.classList.contains("callout-warning")) return "callout-warning";
        if (t.classList.contains("callout-success")) return "callout-success";
      }
      t = t.parentNode;
    }
    return "paragraph";
  }
  detectTextAlign(e) {
    let t = e;
    for (; t && t !== this.editorEl; ) {
      if (t instanceof HTMLElement) {
        const a = t.style.textAlign;
        if (a === "center" || a === "right" || a === "justify") return a;
        const n = window.getComputedStyle(t).textAlign;
        if (n === "center") return "center";
        if (n === "right" || n === "end") return "right";
        if (n === "justify") return "justify";
      }
      t = t.parentNode;
    }
    return "left";
  }
  // ── Inline Formatting ──────────────────────────────────────────────
  bold() {
    this.execCmd("bold"), this.snapshot(), this.emitChange();
  }
  italic() {
    this.execCmd("italic"), this.snapshot(), this.emitChange();
  }
  underline() {
    this.execCmd("underline"), this.snapshot(), this.emitChange();
  }
  strikethrough() {
    this.execCmd("strikethrough"), this.snapshot(), this.emitChange();
  }
  superscript() {
    this.execCmd("superscript"), this.snapshot(), this.emitChange();
  }
  subscript() {
    this.execCmd("subscript"), this.snapshot(), this.emitChange();
  }
  inlineCode() {
    const e = this.getSel();
    if (!e || e.rangeCount === 0) return;
    const t = e.getRangeAt(0);
    if (this.selectionState.isCode) {
      const a = this.findParentTag(t.commonAncestorContainer, "CODE");
      if (a && a.parentNode) {
        const n = document.createTextNode(a.textContent || "");
        a.parentNode.replaceChild(n, a);
        const s = document.createRange();
        s.selectNodeContents(n), e.removeAllRanges(), e.addRange(s);
      }
    } else if (!e.isCollapsed) {
      const a = document.createElement("code");
      try {
        t.surroundContents(a);
      } catch {
        const s = t.extractContents();
        a.appendChild(s), t.insertNode(a);
      }
      const n = document.createRange();
      n.selectNodeContents(a), e.removeAllRanges(), e.addRange(n);
    }
    this.snapshot(), this.emitChange();
  }
  highlight() {
    const e = this.getSel();
    if (!e || e.rangeCount === 0) return;
    const t = e.getRangeAt(0);
    if (this.selectionState.isHighlight) {
      const a = this.findParentTag(t.commonAncestorContainer, "MARK");
      if (a && a.parentNode) {
        const n = document.createTextNode(a.textContent || "");
        a.parentNode.replaceChild(n, a);
        const s = document.createRange();
        s.selectNodeContents(n), e.removeAllRanges(), e.addRange(s);
      }
    } else if (!e.isCollapsed) {
      const a = document.createElement("mark");
      try {
        t.surroundContents(a);
      } catch {
        const s = t.extractContents();
        a.appendChild(s), t.insertNode(a);
      }
      const n = document.createRange();
      n.selectNodeContents(a), e.removeAllRanges(), e.addRange(n);
    }
    this.snapshot(), this.emitChange();
  }
  findParentTag(e, t) {
    let a = e;
    for (; a && a !== this.editorEl; ) {
      if (a instanceof HTMLElement && a.tagName === t) return a;
      a = a.parentNode;
    }
    return null;
  }
  // ── Link ───────────────────────────────────────────────────────────
  link(e) {
    const t = this.getSel();
    if (!(!t || t.rangeCount === 0)) {
      if (t.isCollapsed) {
        const a = document.createElement("a");
        a.href = e, a.target = "_blank", a.rel = "noopener noreferrer", a.textContent = e, t.getRangeAt(0).insertNode(a);
        const s = document.createRange();
        s.setStartAfter(a), s.collapse(!0), t.removeAllRanges(), t.addRange(s);
      } else {
        this.execCmd("createLink", e);
        const n = t.getRangeAt(0).commonAncestorContainer;
        (n instanceof HTMLElement ? n.querySelectorAll("a[href]") : n.parentElement?.querySelectorAll("a[href]") ?? []).forEach((o) => {
          const d = o;
          (d.href === e || d.getAttribute("href") === e) && (d.target = "_blank", d.rel = "noopener noreferrer");
        });
      }
      this.snapshot(), this.emitChange();
    }
  }
  unlink() {
    this.execCmd("unlink"), this.snapshot(), this.emitChange();
  }
  // ── Text Color & Font ─────────────────────────────────────────────
  textColor(e) {
    this.execCmd("foreColor", e), this.snapshot(), this.emitChange();
  }
  bgColor(e) {
    this.execCmd("hiliteColor", e), this.snapshot(), this.emitChange();
  }
  fontFamily(e) {
    this.execCmd("fontName", e), this.snapshot(), this.emitChange();
  }
  fontSize(e) {
    this.execCmd("fontSize", e), this.snapshot(), this.emitChange();
  }
  clearFormat() {
    this.execCmd("removeFormat"), this.snapshot(), this.emitChange();
  }
  // ── Alignment ──────────────────────────────────────────────────────
  setAlign(e) {
    switch (e) {
      case "left":
        this.execCmd("justifyLeft");
        break;
      case "center":
        this.execCmd("justifyCenter");
        break;
      case "right":
        this.execCmd("justifyRight");
        break;
      case "justify":
        this.execCmd("justifyFull");
        break;
    }
    this.snapshot(), this.emitChange();
  }
  indent() {
    this.execCmd("indent"), this.snapshot(), this.emitChange();
  }
  outdent() {
    this.execCmd("outdent"), this.snapshot(), this.emitChange();
  }
  // ── Block Commands ─────────────────────────────────────────────────
  setBlockType(e) {
    switch (e) {
      case "paragraph":
        this.execCmd("formatBlock", "P");
        break;
      case "h1":
        this.execCmd("formatBlock", "H1");
        break;
      case "h2":
        this.execCmd("formatBlock", "H2");
        break;
      case "h3":
        this.execCmd("formatBlock", "H3");
        break;
      case "h4":
        this.execCmd("formatBlock", "H4");
        break;
      case "blockquote":
        this.execCmd("formatBlock", "BLOCKQUOTE");
        break;
      case "ul":
        this.execCmd("insertUnorderedList");
        break;
      case "ol":
        this.execCmd("insertOrderedList");
        break;
      case "hr":
        this.insertHR();
        return;
      case "code":
        this.insertCodeBlock();
        return;
      case "callout-info":
      case "callout-warning":
      case "callout-success":
        this.insertCallout(e);
        return;
    }
    this.snapshot(), this.emitChange();
  }
  insertHR() {
    const e = this.getSel();
    if (!e || e.rangeCount === 0) return;
    const t = e.getRangeAt(0), a = document.createElement("hr"), n = document.createElement("p");
    n.innerHTML = "<br>", t.deleteContents(), t.insertNode(n), t.insertNode(a);
    const s = document.createRange();
    s.setStart(n, 0), s.collapse(!0), e.removeAllRanges(), e.addRange(s), this.snapshot(), this.emitChange();
  }
  insertCodeBlock() {
    const e = this.getSel();
    if (!e || e.rangeCount === 0) return;
    const t = e.getRangeAt(0), a = document.createElement("pre"), n = document.createElement("code"), s = t.toString();
    n.textContent = s || `
`, a.appendChild(n), this.insertBlock(a, t), this.placeCaret(n, 0), this.snapshot(), this.emitChange();
  }
  insertCallout(e) {
    const t = this.getSel();
    if (!t || t.rangeCount === 0) return;
    const a = e.replace("callout-", ""), n = { info: "ℹ️", warning: "⚠️", success: "✅" }, s = document.createElement("div");
    s.className = `callout callout-${a}`, s.innerHTML = `<span>${n[a] || "ℹ️"}</span><span contenteditable="true">Type your message here</span>`, this.insertBlock(s, t.getRangeAt(0)), this.snapshot(), this.emitChange();
  }
  insertTable(e = 3, t = 3) {
    const a = this.getSel();
    if (!a || a.rangeCount === 0) return;
    const n = document.createElement("table"), s = document.createElement("thead"), o = document.createElement("tr");
    for (let l = 0; l < t; l++) {
      const c = document.createElement("th");
      c.textContent = `Header ${l + 1}`, o.appendChild(c);
    }
    s.appendChild(o), n.appendChild(s);
    const d = document.createElement("tbody");
    for (let l = 0; l < e - 1; l++) {
      const c = document.createElement("tr");
      for (let u = 0; u < t; u++) {
        const p = document.createElement("td");
        p.innerHTML = "<br>", c.appendChild(p);
      }
      d.appendChild(c);
    }
    n.appendChild(d), this.insertBlock(n, a.getRangeAt(0)), this.snapshot(), this.emitChange();
  }
  // ── Image ──────────────────────────────────────────────────────────
  insertImage(e, t = {}) {
    const a = document.createElement("figure");
    a.setAttribute("data-type", "image"), a.style.textAlign = t.align === "full" ? "center" : t.align || "center", a.style.margin = "1.5rem 0";
    const n = document.createElement("img");
    if (n.src = e, n.alt = t.alt || "", t.title && (n.title = t.title), t.description && n.setAttribute("data-description", t.description), n.style.maxWidth = (t.size || 100) + "%", n.style.borderRadius = "8px", n.style.cursor = "pointer", a.appendChild(n), t.caption) {
      const o = document.createElement("figcaption");
      o.textContent = t.caption, a.appendChild(o);
    }
    if (t.linkUrl) {
      const o = document.createElement("a");
      o.href = t.linkUrl, o.target = "_blank", o.rel = "noopener noreferrer", a.insertBefore(o, n), o.appendChild(n);
    }
    const s = this.getSel();
    if (s && s.rangeCount > 0 && this.editorEl?.contains(s.anchorNode))
      this.insertBlock(a, s.getRangeAt(0));
    else {
      const o = document.createElement("p");
      o.innerHTML = "<br>", this.editorEl?.appendChild(a), this.editorEl?.appendChild(o);
    }
    return this.snapshot(), this.emitChange(), n;
  }
  updateImage(e, t) {
    e.alt = t.alt, t.title ? e.title = t.title : e.removeAttribute("title"), t.description ? e.setAttribute("data-description", t.description) : e.removeAttribute("data-description"), e.style.maxWidth = t.size + "%";
    const a = e.closest("figure");
    if (a) {
      a.style.textAlign = t.align === "full" ? "center" : t.align;
      let n = a.querySelector("figcaption");
      t.caption ? (n || (n = document.createElement("figcaption"), a.appendChild(n)), n.textContent = t.caption) : n && n.remove();
      const s = a.querySelector("a");
      if (t.linkUrl)
        if (s)
          s.href = t.linkUrl;
        else {
          const o = document.createElement("a");
          o.href = t.linkUrl, o.target = "_blank", o.rel = "noopener noreferrer", a.insertBefore(o, e), o.appendChild(e);
        }
      else s && (a.insertBefore(e, s), s.remove());
    }
    this.snapshot(), this.emitChange();
  }
  deleteImage(e) {
    const t = e.closest("figure");
    t ? t.remove() : e.remove(), this.snapshot(), this.emitChange();
  }
  // ── Block Helpers ──────────────────────────────────────────────────
  insertBlock(e, t) {
    let a = t.startContainer;
    for (; a && a !== this.editorEl && a.parentNode !== this.editorEl; )
      a = a.parentNode;
    a && a.parentNode === this.editorEl ? this.editorEl.insertBefore(e, a.nextSibling) : this.editorEl?.appendChild(e);
    const n = document.createElement("p");
    n.innerHTML = "<br>", e.parentNode?.insertBefore(n, e.nextSibling);
  }
  placeCaret(e, t) {
    const a = this.getSel();
    if (!a) return;
    const n = document.createRange();
    n.setStart(e, t), n.collapse(!0), a.removeAllRanges(), a.addRange(n);
  }
  // ── Undo/Redo ──────────────────────────────────────────────────────
  snapshot() {
    this.editorEl && this.history.snapshot(this.editorEl.innerHTML);
  }
  doUndo() {
    if (!this.editorEl) return;
    const e = this.history.undo(this.editorEl.innerHTML);
    e !== null && (this.editorEl.innerHTML = e, this.emitChange());
  }
  doRedo() {
    if (!this.editorEl) return;
    const e = this.history.redo();
    e !== null && (this.editorEl.innerHTML = e, this.emitChange());
  }
  // ── Event Binding ──────────────────────────────────────────────────
  bindEvents() {
    this.editorEl && (this.editorEl.addEventListener("input", () => this.handleInput()), this.editorEl.addEventListener("keydown", (e) => this.handleKeydown(e)), this.editorEl.addEventListener("mouseup", () => this.handleSelectionChange()), this.editorEl.addEventListener("keyup", () => this.handleSelectionChange()), this.editorEl.addEventListener("compositionstart", () => {
      this.isComposing = !0, this.history.setComposing(!0);
    }), this.editorEl.addEventListener("compositionend", () => {
      this.isComposing = !1, this.history.setComposing(!1);
    }), this.editorEl.addEventListener("paste", (e) => this.handlePaste(e)), this.editorEl.addEventListener("drop", (e) => this.handleDrop(e)), this.editorEl.addEventListener("click", (e) => this.handleClick(e)));
  }
  handleInput() {
    if (this.isComposing) return;
    const e = this.getSel();
    if (e && e.rangeCount > 0) {
      const t = e.getRangeAt(0).startContainer;
      if (t.nodeType === Node.TEXT_NODE && t.textContent) {
        const a = t.textContent;
        if (a === "/" || a.endsWith("/")) {
          const n = a.lastIndexOf(`
`) + 1;
          if (a.substring(n).trim() === "/") {
            const d = e.getRangeAt(0).getBoundingClientRect(), l = this.editorEl?.getBoundingClientRect();
            l && this.onSlashTrigger?.(
              d.left - l.left,
              d.bottom - l.top + 4
            );
          }
        } else
          this.onSlashClose?.();
        if (a.endsWith(" ") || a.endsWith(" ")) {
          const n = B(a);
          if (n) {
            O(this.shadowRoot, n, (s, o) => this.execCmd(s, o)), this.snapshot(), this.emitChange();
            return;
          }
        }
      }
    }
    this.snapshot(), this.emitChange();
  }
  handleKeydown(e) {
    const t = this.getSel();
    if (t && t.rangeCount > 0) {
      const n = t.getRangeAt(0).startContainer;
      if (U(e, n)) {
        j(e, this.shadowRoot), this.snapshot(), this.emitChange();
        return;
      }
    }
    if (e.key === "Enter" && !e.shiftKey && t && t.rangeCount > 0) {
      const n = t.getRangeAt(0).startContainer, s = this.findParentTag(n, "LI");
      if (s && (s.textContent || "").trim() === "") {
        e.preventDefault();
        const o = s.parentElement;
        if (o) {
          const d = document.createElement("p");
          d.innerHTML = "<br>", o.parentNode?.insertBefore(d, o.nextSibling), s.remove(), o.children.length === 0 && o.remove(), this.placeCaret(d, 0), this.snapshot(), this.emitChange();
        }
        return;
      }
    }
    const a = P(e);
    if (a) {
      e.preventDefault(), this.executeAction(a);
      return;
    }
  }
  executeAction(e) {
    switch (e) {
      case "bold":
        this.bold();
        break;
      case "italic":
        this.italic();
        break;
      case "underline":
        this.underline();
        break;
      case "link":
        this.onLinkTrigger?.();
        break;
      case "undo":
        this.doUndo();
        break;
      case "redo":
        this.doRedo();
        break;
      case "save":
        this.onSave?.();
        break;
      case "savePublish":
        this.onSavePublish?.();
        break;
      case "inlineCode":
        this.inlineCode();
        break;
      case "highlight":
        this.highlight();
        break;
      case "strikethrough":
        this.strikethrough();
        break;
      case "alignLeft":
        this.setAlign("left");
        break;
      case "alignRight":
        this.setAlign("right");
        break;
      case "alignJustify":
        this.setAlign("justify");
        break;
      case "indent":
        this.indent();
        break;
      case "outdent":
        this.outdent();
        break;
      case "orderedList":
        this.setBlockType("ol");
        break;
      case "unorderedList":
        this.setBlockType("ul");
        break;
    }
    this.updateSelectionState();
  }
  handleSelectionChange() {
    this.updateSelectionState(), this.emitChange();
  }
  handleClick(e) {
    const t = e.target;
    t.tagName === "IMG" && this.onImageClick?.(t), this.updateSelectionState(), this.emitChange();
  }
  handlePaste(e) {
    const t = e.clipboardData?.items;
    if (t) {
      for (let a = 0; a < t.length; a++)
        if (t[a].type.startsWith("image/")) {
          e.preventDefault();
          const n = t[a].getAsFile();
          n && this.insertImageFromFile(n);
          return;
        }
    }
  }
  handleDrop(e) {
    const t = e.dataTransfer?.files;
    if (t) {
      for (let a = 0; a < t.length; a++)
        if (t[a].type.startsWith("image/")) {
          e.preventDefault(), this.insertImageFromFile(t[a]);
          return;
        }
    }
  }
  insertImageFromFile(e) {
    const t = new FileReader();
    t.onload = (a) => {
      const n = a.target?.result;
      n && this.insertImage(n, {
        alt: e.name.replace(/\.[^.]+$/, "")
      });
    }, t.readAsDataURL(e);
  }
}
const W = {
  ArrowLeft: [
    "M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"
  ],
  Clock: [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h56A8,8,0,0,1,192,128Z"
  ],
  SpinnerGap: [
    "M136,32V64a8,8,0,0,1-16,0V32a8,8,0,0,1,16,0Zm37.25,58.75a8,8,0,0,0,5.66-2.35l22.63-22.62a8,8,0,0,0-11.32-11.32L167.6,77.09a8,8,0,0,0,5.65,13.66ZM224,120H192a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16Zm-45.09,47.6a8,8,0,0,0-11.31,11.31l22.62,22.63a8,8,0,0,0,11.32-11.32ZM128,184a8,8,0,0,0-8,8v32a8,8,0,0,0,16,0V192A8,8,0,0,0,128,184ZM77.09,167.6,54.46,190.22a8,8,0,0,0,11.32,11.32L88.4,178.91A8,8,0,0,0,77.09,167.6ZM72,128a8,8,0,0,0-8-8H32a8,8,0,0,0,0,16H64A8,8,0,0,0,72,128Z"
  ],
  CheckCircle: [
    "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"
  ],
  Eye: [
    "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,123.97,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.29A169.47,169.47,0,0,1,24.57,128,169.47,169.47,0,0,1,48.07,97.29C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.29A169.47,169.47,0,0,1,231.43,128C223.72,141.11,184.1,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"
  ],
  Sun: [
    "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"
  ],
  Moon: [
    "M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,228a103.09,103.09,0,0,0,51.47-13.61,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23Zm-44.64,41.1A88,88,0,0,1,65.67,76.1,89.26,89.26,0,0,1,87,53.48,104.08,104.08,0,0,0,202.52,169,89.26,89.26,0,0,1,188.9,183.33Z"
  ],
  GearSix: [
    "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,42.23,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.13a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,213.76,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.93,97.88a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l-.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"
  ],
  CaretDown: [
    "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"
  ],
  TextB: [
    "M178.48,115.7A44,44,0,0,0,148,40H80A8,8,0,0,0,72,48V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"
  ],
  TextItalic: [
    "M200,56a8,8,0,0,1-8,8H157.77L115.1,192H152a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16h34.23L140.9,64H104a8,8,0,0,1,0-16h88A8,8,0,0,1,200,56Z"
  ],
  TextUnderline: [
    "M184,56v80a56,56,0,0,1-112,0V56a8,8,0,0,1,16,0v80a40,40,0,0,0,80,0V56a8,8,0,0,1,16,0Zm24,152H48a8,8,0,0,0,0,16H208a8,8,0,0,0,0-16Z"
  ],
  TextStrikethrough: [
    "M224,128a8,8,0,0,1-8,8H175.43c10.82,8.14,16.57,18.56,16.57,32,0,30.88-31.36,48-72,48-32,0-57.8-12.82-68.74-34.11a8,8,0,0,1,14.18-7.4C73.2,189.39,93.92,200,120,200c31.44,0,56-12.23,56-32,0-15.09-13.27-24.53-39.42-32H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM76.33,104a8,8,0,0,0,7.61-10.49A17.3,17.3,0,0,1,83,88c0-19.77,24.56-32,57-32,23.57,0,43.33,7.52,52.59,20a8,8,0,1,0,13-9.4C193.33,50.17,168.59,40,140,40,99.36,40,67,56.5,67,88a33.51,33.51,0,0,0,1.82,11.07A8,8,0,0,0,76.33,104Z"
  ],
  Code: [
    "M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"
  ],
  Link: [
    "M137.54,186.36a8,8,0,0,1,0,11.31l-9.94,10A56,56,0,0,1,48.38,128.4L72.5,104.28A56,56,0,0,1,149.31,102a8,8,0,1,1-10.64,12,40,40,0,0,0-54.85,1.63L59.7,139.72a40,40,0,0,0,56.58,56.58l9.94-9.94A8,8,0,0,1,137.54,186.36Zm70.08-138a56.08,56.08,0,0,0-79.22,0l-9.94,9.95a8,8,0,0,0,11.32,11.31l9.94-9.94a40,40,0,0,1,56.58,56.58L172.18,140.4a40,40,0,0,1-54.85,1.63,8,8,0,1,0-10.64,12,56,56,0,0,0,76.81-2.26l24.12-24.12A56.08,56.08,0,0,0,207.62,48.38Z"
  ],
  TextSuperscript: [
    "M248,144H200a8,8,0,0,1-6.31-12.91l44.69-57.53A20,20,0,1,0,204.56,60a8,8,0,0,1-15.18-5.08A36,36,0,0,1,256,68a35.52,35.52,0,0,1-7.06,21.35L212.62,136H248a8,8,0,0,1,0,16ZM59.31,116l37.79-64.22a8,8,0,0,0-13.76-8.18L46,107.08,8.66,43.56a8,8,0,0,0-13.76,8.18L32.69,116,4.23,164.25a8,8,0,0,0,2.78,11,8,8,0,0,0,11-2.78L46,116.58l28,47.87a8,8,0,0,0,6.89,3.94,7.92,7.92,0,0,0,4.09-1.14,8,8,0,0,0,2.78-11Z"
  ],
  TextSubscript: [
    "M248,248H200a8,8,0,0,1-6.31-12.91l44.69-57.53A20,20,0,1,0,204.56,164a8,8,0,0,1-15.18-5.08A36,36,0,0,1,256,172a35.52,35.52,0,0,1-7.06,21.35L212.62,240H248a8,8,0,0,1,0,16ZM59.31,116l37.79-64.22a8,8,0,0,0-13.76-8.18L46,107.08,8.66,43.56a8,8,0,0,0-13.76,8.18L32.69,116,4.23,164.25a8,8,0,0,0,2.78,11,8,8,0,0,0,11-2.78L46,116.58l28,47.87a8,8,0,0,0,6.89,3.94,7.92,7.92,0,0,0,4.09-1.14,8,8,0,0,0,2.78-11Z"
  ],
  TextAlignLeft: [
    "M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"
  ],
  TextAlignCenter: [
    "M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm32,48H192a8,8,0,0,0,0-16H64a8,8,0,0,0,0,16Zm152,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"
  ],
  TextAlignRight: [
    "M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm184,32H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"
  ],
  TextAlignJustify: [
    "M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm184,32H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"
  ],
  ListBullets: [
    "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z"
  ],
  ListNumbers: [
    "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,113.06V40a8,8,0,0,0-16,0v72a8,8,0,0,0,16,0ZM56,176H40V164a8,8,0,0,1,16,0,8,8,0,0,0,16,0,24,24,0,0,0-48,0v20a8,8,0,0,0,8,8H48v12a8,8,0,0,1-16,0,8,8,0,0,0-16,0,24,24,0,0,0,48,0V184A8,8,0,0,0,56,176Z"
  ],
  TextIndent: [
    "M224,128a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h96A8,8,0,0,1,224,128ZM120,72h96a8,8,0,0,0,0-16H120a8,8,0,0,0,0,16Zm96,112H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM28.27,141l48,36A8,8,0,0,0,88.73,173V101a8,8,0,0,0-12.46-6.63l-48,36a8,8,0,0,0,0,10.63Z"
  ],
  TextOutdent: [
    "M224,128a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h96A8,8,0,0,1,224,128ZM120,72h96a8,8,0,0,0,0-16H120a8,8,0,0,0,0,16Zm96,112H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM31.33,170.63l48-36a8,8,0,0,0,0-13.26l-48-36A8,8,0,0,0,19.27,91.63V164.37a8,8,0,0,0,12.06,6.26Z"
  ],
  Quotes: [
    "M100,56H40A16,16,0,0,0,24,72v64a16,16,0,0,0,16,16h60v4a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,100,56Zm0,80H40V72h60ZM216,56H156a16,16,0,0,0-16,16v64a16,16,0,0,0,16,16h60v4a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,216,56Zm0,80H156V72h60Z"
  ],
  Minus: [
    "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"
  ],
  CodeBlock: [
    "M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29Z"
  ],
  Table: [
    "M224,48H32A8,8,0,0,0,24,56V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm56,32V160H216v32Z"
  ],
  Image: [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,200V172l52.69-52.68,64,64H40Zm176,0H179.31l-40-40,20-20L216,196.69V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z"
  ],
  HighlighterCircle: [
    "M201.54,54.46A104,104,0,0,0,54.46,201.54,104,104,0,0,0,201.54,54.46ZM88,192V152h80v40a88.52,88.52,0,0,1-80,0Zm102.06-5.94A88.38,88.38,0,0,1,184,190.67V152a16,16,0,0,0-16-16V96a16,16,0,0,0-16-16H104A16,16,0,0,0,88,96v40a16,16,0,0,0-16,16v38.67a88.38,88.38,0,0,1-6.06-4.61,88,88,0,1,1,124.12,0ZM104,96h48v40H104Z"
  ],
  Eraser: [
    "M225,80.4,183.56,39a16,16,0,0,0-22.63,0L36.68,163.16a16,16,0,0,0,0,22.63L68.5,217.6a4,4,0,0,0,2.83,1.17H216a8,8,0,0,0,0-16H130.67l94.33-99.74A16,16,0,0,0,225,80.4ZM108.68,200.68H75.31L48,173.37l45.66-45.66L139.31,173.37Zm105-105L164,147.31,118.34,101.66l49.66-49.66,45.66,45.66Z"
  ],
  ArrowCounterClockwise: [
    "M224,128a96,96,0,0,1-96,96H80a8,8,0,0,1,0-16h48a80,80,0,1,0-80-80V184a8,8,0,0,1-16,0V128a96,96,0,0,1,192,0ZM88,88a8,8,0,0,0,0-16L40,72a8,8,0,0,0,0,16Z"
  ],
  ArrowClockwise: [
    "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16h28.69L187.81,71.12A80,80,0,1,0,208,128a8,8,0,0,1,16,0A96,96,0,1,1,199.12,59.81L224,35.31V56A8,8,0,0,1,240,56Z"
  ],
  MagnifyingGlass: [
    "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"
  ],
  Paragraph: [
    "M208,40H96a64,64,0,0,0,0,128h40v48a8,8,0,0,0,16,0V56h32V216a8,8,0,0,0,16,0V56h8a8,8,0,0,0,0-16ZM136,152H96a48,48,0,0,1,0-96h40Z"
  ],
  TextHOne: [
    "M152,56V176a8,8,0,0,1-16,0V124H48v52a8,8,0,0,1-16,0V56a8,8,0,0,1,16,0v52h88V56a8,8,0,0,1,16,0Zm71.77,83.76L200,157.88V120a8,8,0,0,0-16,0v56a8,8,0,0,0,16,0V172.12l23.77-18.12a8,8,0,0,0-9.54-12.84Z"
  ],
  TextHTwo: [
    "M152,56V176a8,8,0,0,1-16,0V124H48v52a8,8,0,0,1-16,0V56a8,8,0,0,1,16,0v52h88V56a8,8,0,0,1,16,0Zm88,118H216.82l25.72-31.55A32,32,0,1,0,189.83,116a8,8,0,0,0,15.42,4.33A16,16,0,1,1,232,134.27l-35.89,44A8,8,0,0,0,202,192h38a8,8,0,0,0,0-16Z"
  ],
  TextHThree: [
    "M152,56V176a8,8,0,0,1-16,0V124H48v52a8,8,0,0,1-16,0V56a8,8,0,0,1,16,0v52h88V56a8,8,0,0,1,16,0Zm88,92a36,36,0,0,1-36,36,35.67,35.67,0,0,1-25.46-10.54,8,8,0,0,1,11.32-11.32A20,20,0,1,0,204,128a8,8,0,0,1-6.31-12.91L215.68,94H192a8,8,0,0,1,0-16h40a8,8,0,0,1,6.31,12.91l-20.48,26.34A36.09,36.09,0,0,1,240,148Z"
  ],
  Info: [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"
  ],
  Warning: [
    "M236.8,188.09,149.35,36.22a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z"
  ],
  Globe: [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.62,87.62,0,0,1-6.4,32.94l-44.7-27.49a15.92,15.92,0,0,0-6.24-2.23l-22.82-3.08a16.11,16.11,0,0,0-16,7.86h-8.72l-3.8-7.86a15.91,15.91,0,0,0-11-8.67l-8-1.73L96.14,104H132.7a16,16,0,0,0,11.31-4.69l20-20a16,16,0,0,0,4.69-11.31V63.31A87.6,87.6,0,0,1,216,128ZM40,128a87.55,87.55,0,0,1,48.59-78.28V56a16,16,0,0,0,16,16h2.73L95.5,90.75a16,16,0,0,0-3.14,14.08l2,8.47a16.06,16.06,0,0,0,11,11.6l.42.11L116.69,138a16.29,16.29,0,0,0,5.31,8.67l3.56,26.42a16,16,0,0,0,8.37,12l22.84,13.88A87.76,87.76,0,0,1,40,128Z"
  ],
  Check: [
    "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"
  ],
  LinkBreak: [
    "M232,128a8,8,0,0,1-8,8H192a8,8,0,0,1,0-16h32A8,8,0,0,1,232,128ZM72,128a8,8,0,0,0-8-8H32a8,8,0,0,0,0,16H64A8,8,0,0,0,72,128Zm-8,56a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V192A8,8,0,0,0,64,184Zm128,0a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V192A8,8,0,0,0,192,184ZM64,72a8,8,0,0,0,8-8V40a8,8,0,0,0-16,0V64A8,8,0,0,0,64,72ZM192,72a8,8,0,0,0,8-8V40a8,8,0,0,0-16,0V64A8,8,0,0,0,192,72Z"
  ],
  X: [
    "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"
  ],
  ArrowsOutSimple: [
    "M216,48V96a8,8,0,0,1-16,0V67.31l-58.34,58.35a8,8,0,0,1-11.32-11.32L188.69,56H160a8,8,0,0,1,0-16h48A8,8,0,0,1,216,48ZM114.34,141.66a8,8,0,0,0-11.32,0L44.69,200H16a8,8,0,0,0,0,16H64a8,8,0,0,0,8-8V160a8,8,0,0,0-16,0v28.69l-58.34-58.35a8,8,0,0,0-11.32,11.32L44.69,200Z"
  ],
  FloppyDisk: [
    "M219.31,72,184,36.69A15.86,15.86,0,0,0,172.69,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V83.31A15.86,15.86,0,0,0,219.31,72ZM208,208H48V48H172.69L208,83.31ZM160,72H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm-32,56a32,32,0,1,0,32,32A32,32,0,0,0,128,128Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,176Z"
  ],
  Trash: [
    "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"
  ],
  Folder: [
    "M216,72H131.31L104,44.69A15.86,15.86,0,0,0,92.69,40H40A16,16,0,0,0,24,56V200.62A15.4,15.4,0,0,0,39.38,216H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72ZM40,56H92.69l16,16H40ZM216,200H40V88H216Z"
  ],
  Tag: [
    "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z"
  ],
  Plus: [
    "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"
  ],
  CursorText: [
    "M188,208a8,8,0,0,1-8,8H160a44.05,44.05,0,0,1-44-44V140H96a8,8,0,0,1,0-16h20V84A44.05,44.05,0,0,1,160,40h20a8,8,0,0,1,0,16H160a28,28,0,0,0-28,28v40h20a8,8,0,0,1,0,16H132v32a28,28,0,0,0,28,28h20A8,8,0,0,1,188,208ZM76,40H56a8,8,0,0,0,0,16H76a28,28,0,0,1,28,28v40H84a8,8,0,0,0,0,16h20v32A28,28,0,0,1,76,200H56a8,8,0,0,0,0,16H76a44.05,44.05,0,0,0,44-44V140h0V84A44.05,44.05,0,0,0,76,40Z"
  ],
  FileCode: [
    "M181.66,82.34l-56-56A8,8,0,0,0,120,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,181.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48Zm-42.34-77.66a8,8,0,0,1,0,11.32l-24,24a8,8,0,0,1-11.32-11.32L140.69,144l-18.35-18.34a8,8,0,0,1,11.32-11.32Zm-48,0a8,8,0,0,1,0,11.32l-18.35,18.34L109.66,186.34a8,8,0,0,1-11.32,11.32l-24-24a8,8,0,0,1,0-11.32l24-24A8,8,0,0,1,109.66,138.34Z"
  ],
  MarkdownLogo: [
    "M232,48H24A16,16,0,0,0,8,64V192a16,16,0,0,0,16,16H232a16,16,0,0,0,16-16V64A16,16,0,0,0,232,48Zm0,144H24V64H232V192ZM120,128v40a8,8,0,0,1-16,0V137.54L81.32,159A8,8,0,0,1,70,159L48,137.54V168a8,8,0,0,1-16,0V128a8,8,0,0,1,12.35-6.73l31.33,24.27L107.05,121.27A8,8,0,0,1,120,128Zm96,0-32,40a8,8,0,0,1-12.56,0L140,128a8,8,0,0,1,12.56-10l19.44,24.29L191.44,118A8,8,0,0,1,216,128Z"
  ],
  Columns: [
    "M104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32Zm0,176H56V48h48ZM200,32H152a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H152V48h48Z"
  ]
};
function r(i, e = 16) {
  const t = W[i];
  if (!t) return "";
  const a = t.map((n) => `<path d="${n}" />`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${e}" viewBox="0 0 256 256" fill="currentColor">${a}</svg>`;
}
const S = [
  { label: "Paragraph", value: "paragraph", tag: "P" },
  { label: "Heading 1", value: "h1", tag: "H1" },
  { label: "Heading 2", value: "h2", tag: "H2" },
  { label: "Heading 3", value: "h3", tag: "H3" },
  { label: "Heading 4", value: "h4", tag: "H4" },
  { label: "Blockquote", value: "blockquote", tag: "BLOCKQUOTE" },
  { label: "Code Block", value: "code", tag: "PRE" },
  { label: "Bullet List", value: "ul", tag: "UL" },
  { label: "Numbered List", value: "ol", tag: "OL" }
];
function K(i, e, t, a) {
  let n = i.querySelector(".toolbar");
  if (!n) {
    n = document.createElement("div"), n.className = "toolbar";
    const l = i.querySelector(".editor-shell"), c = i.querySelector(".editor-body");
    l && c && l.insertBefore(n, c);
  }
  const s = S.find((l) => l.value === e.blockType)?.label ?? "Paragraph", o = 0, d = 2;
  n.innerHTML = `
    <div class="tb-row">
      <div class="tb-dropdown" data-dropdown="blocktype">
        <button class="tb-dropdown-btn" data-toggle="blocktype">${s} ${r("CaretDown", 10)}</button>
        <div class="tb-dropdown-menu hidden" data-menu="blocktype">
          ${S.map((l) => `<button class="dropdown-item${l.value === e.blockType ? " active" : ""}" data-block="${l.value}">${l.label}</button>`).join("")}
        </div>
      </div>
      <div class="tb-dropdown" data-dropdown="fontfamily">
        <button class="tb-dropdown-btn" data-toggle="fontfamily">${y[o].label} ${r("CaretDown", 10)}</button>
        <div class="tb-dropdown-menu hidden" data-menu="fontfamily">
          ${y.map((l, c) => `<button class="dropdown-item${c === o ? " active" : ""}" data-font="${l.value}" style="font-family:${l.value}">${l.label}</button>`).join("")}
        </div>
      </div>
      <div class="tb-dropdown" data-dropdown="fontsize">
        <button class="tb-dropdown-btn" data-toggle="fontsize">${w[d].label}px ${r("CaretDown", 10)}</button>
        <div class="tb-dropdown-menu hidden" data-menu="fontsize">
          ${w.map((l, c) => `<button class="dropdown-item${c === d ? " active" : ""}" data-size="${l.value}">${l.label}px</button>`).join("")}
        </div>
      </div>
      <div class="tb-dropdown" data-dropdown="textcolor">
        <button class="tb-dropdown-btn" data-toggle="textcolor"><span style="font-weight:700;border-bottom:3px solid var(--fg)">A</span></button>
        <div class="tb-dropdown-menu hidden" data-menu="textcolor">
          <div class="color-grid">
            ${C.map((l) => `<button class="color-swatch" style="background:${l}" data-color="${l}" data-colortype="text"></button>`).join("")}
          </div>
        </div>
      </div>
      <div class="tb-dropdown" data-dropdown="bgcolor">
        <button class="tb-dropdown-btn" data-toggle="bgcolor"><span style="font-weight:700;background:linear-gradient(135deg,#ff6b6b,#ffd93d,#6bcb77,#4d96ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent">A</span></button>
        <div class="tb-dropdown-menu hidden" data-menu="bgcolor">
          <div class="color-grid">
            ${C.map((l) => `<button class="color-swatch" style="background:${l}" data-color="${l}" data-colortype="bg"></button>`).join("")}
          </div>
        </div>
      </div>
      <span class="tb-sep"></span>
      <button class="tb-btn" data-cmd="doUndo" title="Undo ⌘Z">${r("ArrowCounterClockwise", 16)}</button>
      <button class="tb-btn" data-cmd="doRedo" title="Redo ⌘⇧Z">${r("ArrowClockwise", 16)}</button>
      <button class="tb-btn" data-cmd="clearFormat" title="Clear Formatting">${r("Eraser", 16)}</button>
    </div>
    <div class="tb-row">
      <button class="tb-btn${e.isBold ? " active" : ""}" data-cmd="bold" title="Bold ⌘B">${r("TextB", 16)}</button>
      <button class="tb-btn${e.isItalic ? " active" : ""}" data-cmd="italic" title="Italic ⌘I">${r("TextItalic", 16)}</button>
      <button class="tb-btn${e.isUnderline ? " active" : ""}" data-cmd="underline" title="Underline ⌘U">${r("TextUnderline", 16)}</button>
      <button class="tb-btn${e.isStrikethrough ? " active" : ""}" data-cmd="strikethrough" title="Strikethrough">${r("TextStrikethrough", 16)}</button>
      <button class="tb-btn${e.isCode ? " active" : ""}" data-cmd="inlineCode" title="Code ⌘E">${r("Code", 16)}</button>
      <button class="tb-btn${e.isHighlight ? " active" : ""}" data-cmd="highlight" title="Highlight ⌘⇧M">${r("HighlighterCircle", 16)}</button>
      <button class="tb-btn${e.isSuperscript ? " active" : ""}" data-cmd="superscript" title="Superscript">${r("TextSuperscript", 16)}</button>
      <button class="tb-btn${e.isSubscript ? " active" : ""}" data-cmd="subscript" title="Subscript">${r("TextSubscript", 16)}</button>
      <button class="tb-btn${e.isLink ? " active" : ""}" data-cmd="linkTrigger" title="Link ⌘K">${r("Link", 16)}</button>
      <span class="tb-sep"></span>
      <button class="tb-btn${e.textAlign === "left" ? " active" : ""}" data-align="left" title="Align Left">${r("TextAlignLeft", 16)}</button>
      <button class="tb-btn${e.textAlign === "center" ? " active" : ""}" data-align="center" title="Align Center">${r("TextAlignCenter", 16)}</button>
      <button class="tb-btn${e.textAlign === "right" ? " active" : ""}" data-align="right" title="Align Right">${r("TextAlignRight", 16)}</button>
      <button class="tb-btn${e.textAlign === "justify" ? " active" : ""}" data-align="justify" title="Align Justify">${r("TextAlignJustify", 16)}</button>
      <span class="tb-sep"></span>
      <button class="tb-btn" data-block="ul" title="Bullets ⌘⇧8">${r("ListBullets", 16)}</button>
      <button class="tb-btn" data-block="ol" title="Numbers ⌘⇧7">${r("ListNumbers", 16)}</button>
      <button class="tb-btn" data-cmd="indent" title="Indent ⌘]">${r("TextIndent", 16)}</button>
      <button class="tb-btn" data-cmd="outdent" title="Outdent ⌘[">${r("TextOutdent", 16)}</button>
      <span class="tb-sep"></span>
      <button class="tb-btn" data-block="blockquote" title="Quote">${r("Quotes", 16)}</button>
      <button class="tb-btn" data-cmd="insertHR" title="Horizontal Rule">${r("Minus", 16)}</button>
      <button class="tb-btn" data-cmd="insertCodeBlock" title="Code Block">${r("CodeBlock", 16)}</button>
      <button class="tb-btn" data-cmd="insertTable" title="Table">${r("Table", 16)}</button>
      <button class="tb-btn" data-action="insertImage" title="Image">${r("Image", 16)}</button>
    </div>
  `, J(n, t, i, a);
}
function J(i, e, t, a) {
  i.addEventListener("mousedown", (s) => {
    const o = s.target.closest("button");
    if (!o) return;
    s.preventDefault();
    const d = o.getAttribute("data-cmd"), l = o.getAttribute("data-block"), c = o.getAttribute("data-align"), u = o.getAttribute("data-toggle"), p = o.getAttribute("data-color"), g = o.getAttribute("data-colortype"), v = o.getAttribute("data-font"), x = o.getAttribute("data-size"), H = o.getAttribute("data-action");
    if (u) {
      b(i);
      const k = i.querySelector(`[data-menu="${u}"]`);
      k && k.classList.toggle("hidden");
      return;
    }
    if (p && g) {
      g === "text" ? e.textColor(p) : e.bgColor(p), b(i), e.focus();
      return;
    }
    if (v) {
      e.fontFamily(v), b(i), e.focus();
      return;
    }
    if (x) {
      e.fontSize(x), b(i), e.focus();
      return;
    }
    if (l) {
      e.setBlockType(l), b(i), e.focus();
      return;
    }
    if (c) {
      e.setAlign(c), e.focus();
      return;
    }
    if (H === "insertImage") {
      a();
      return;
    }
    if (d === "linkTrigger") {
      e.onLinkTrigger?.();
      return;
    }
    d && typeof e[d] == "function" && (e[d](), e.focus());
  });
  const n = (s) => {
    s.target.closest(".tb-dropdown") || b(i);
  };
  t.addEventListener("mousedown", n);
}
function b(i) {
  i.querySelectorAll(".tb-dropdown-menu").forEach((e) => {
    e.classList.add("hidden");
  });
}
const A = [
  { label: "Paragraph", desc: "Plain text", iconName: "Paragraph", type: "paragraph" },
  { label: "Heading 1", desc: "Large heading", iconName: "TextHOne", type: "h1" },
  { label: "Heading 2", desc: "Medium heading", iconName: "TextHTwo", type: "h2" },
  { label: "Heading 3", desc: "Small heading", iconName: "TextHThree", type: "h3" },
  { label: "Blockquote", desc: "Quote block", iconName: "Quotes", type: "blockquote" },
  { label: "Code Block", desc: "Fenced code", iconName: "CodeBlock", type: "code" },
  { label: "Bullet List", desc: "Unordered list", iconName: "ListBullets", type: "ul" },
  { label: "Numbered List", desc: "Ordered list", iconName: "ListNumbers", type: "ol" },
  { label: "Divider", desc: "Horizontal rule", iconName: "Minus", type: "hr" },
  { label: "Info Callout", desc: "Info box", iconName: "Info", type: "callout-info" },
  { label: "Warning", desc: "Warning callout", iconName: "Warning", type: "callout-warning" },
  { label: "Success", desc: "Success callout", iconName: "CheckCircle", type: "callout-success" },
  { label: "Image", desc: "Upload image", iconName: "Image", type: "image" },
  { label: "Table", desc: "3×3 table", iconName: "Table", type: "table" }
];
class Q {
  root;
  engine;
  onInsertImage;
  container = null;
  isOpen = !1;
  filter = "";
  activeIndex = 0;
  position = { x: 0, y: 0 };
  keydownHandler = null;
  clickOutsideHandler = null;
  constructor(e, t, a) {
    this.root = e, this.engine = t, this.onInsertImage = a;
  }
  open(e, t) {
    this.position = { x: e, y: t }, this.filter = "", this.activeIndex = 0, this.isOpen = !0, this.render(), this.bindGlobalEvents(), setTimeout(() => {
      this.container?.querySelector(".slash-input")?.focus();
    }, 0);
  }
  close() {
    this.isOpen = !1, this.unbindGlobalEvents(), this.container && (this.container.remove(), this.container = null);
  }
  getIsOpen() {
    return this.isOpen;
  }
  getFiltered() {
    if (!this.filter) return A;
    const e = this.filter.toLowerCase();
    return A.filter((t) => t.label.toLowerCase().includes(e));
  }
  render() {
    if (!this.isOpen) return;
    this.container || (this.container = document.createElement("div"), this.container.className = "slash-menu", this.root.querySelector(".editor-body")?.appendChild(this.container)), this.container.style.left = this.position.x + "px", this.container.style.top = this.position.y + "px";
    const e = this.getFiltered();
    this.container.innerHTML = `
      <div class="slash-search">
        ${r("MagnifyingGlass", 14)}
        <input class="slash-input" placeholder="Filter..." value="${this.escapeHtml(this.filter)}">
      </div>
      <div class="slash-list">
        ${e.length === 0 ? '<div class="slash-empty">No results</div>' : ""}
        ${e.map((a, n) => `
          <button class="slash-item${n === this.activeIndex ? " active" : ""}" data-idx="${n}" data-type="${a.type}">
            <span class="slash-icon">${r(a.iconName, 18)}</span>
            <span class="slash-text">
              <span class="slash-label">${a.label}</span>
              <span class="slash-desc">${a.desc}</span>
            </span>
          </button>
        `).join("")}
      </div>
    `;
    const t = this.container.querySelector(".slash-input");
    t && t.addEventListener("input", () => {
      this.filter = t.value, this.activeIndex = 0, this.render();
      const a = this.container?.querySelector(".slash-input");
      a?.focus(), a && (a.selectionStart = a.selectionEnd = a.value.length);
    }), this.container.querySelectorAll(".slash-item").forEach((a) => {
      a.addEventListener("mouseenter", () => {
        const n = parseInt(a.getAttribute("data-idx") || "0", 10);
        this.activeIndex = n, this.updateActiveHighlight();
      }), a.addEventListener("mousedown", (n) => {
        n.preventDefault();
        const s = a.getAttribute("data-type");
        this.executeCommand(s);
      });
    });
  }
  updateActiveHighlight() {
    this.container && this.container.querySelectorAll(".slash-item").forEach((e, t) => {
      e.classList.toggle("active", t === this.activeIndex);
    });
  }
  executeCommand(e) {
    if (this.close(), this.engine.focus(), this.removeSlashChar(), e === "image") {
      this.onInsertImage();
      return;
    }
    if (e === "table") {
      this.engine.insertTable();
      return;
    }
    this.engine.setBlockType(e), this.engine.focus();
  }
  removeSlashChar() {
    const t = (() => {
      const s = this.root;
      return typeof s.getSelection == "function" ? s.getSelection() : document.getSelection();
    })();
    if (!t || t.rangeCount === 0) return;
    const a = t.getRangeAt(0), n = a.startContainer;
    if (n instanceof Text && n.textContent) {
      const s = n.textContent.lastIndexOf("/");
      if (s >= 0) {
        n.textContent = n.textContent.slice(0, s) + n.textContent.slice(s + 1);
        const o = Math.min(s, n.textContent.length);
        a.setStart(n, o), a.collapse(!0), t.removeAllRanges(), t.addRange(a);
      }
    }
  }
  bindGlobalEvents() {
    this.keydownHandler = (e) => {
      if (!this.isOpen) return;
      const t = this.getFiltered();
      e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), this.close(), this.engine.focus()) : e.key === "ArrowDown" ? (e.preventDefault(), e.stopPropagation(), this.activeIndex = Math.min(this.activeIndex + 1, t.length - 1), this.updateActiveHighlight(), this.scrollActiveIntoView()) : e.key === "ArrowUp" ? (e.preventDefault(), e.stopPropagation(), this.activeIndex = Math.max(this.activeIndex - 1, 0), this.updateActiveHighlight(), this.scrollActiveIntoView()) : e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), t[this.activeIndex] && this.executeCommand(t[this.activeIndex].type));
    }, this.clickOutsideHandler = (e) => {
      this.container && !this.container.contains(e.target) && this.close();
    }, document.addEventListener("keydown", this.keydownHandler, !0), this.root.addEventListener("mousedown", this.clickOutsideHandler);
  }
  unbindGlobalEvents() {
    this.keydownHandler && (document.removeEventListener("keydown", this.keydownHandler, !0), this.keydownHandler = null), this.clickOutsideHandler && (this.root.removeEventListener("mousedown", this.clickOutsideHandler), this.clickOutsideHandler = null);
  }
  scrollActiveIntoView() {
    this.container?.querySelector(".slash-item.active")?.scrollIntoView({ block: "nearest" });
  }
  escapeHtml(e) {
    return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
}
class X {
  root;
  engine;
  container = null;
  isOpen = !1;
  position = { x: 0, y: 0 };
  currentUrl = "";
  hasExistingLink = !1;
  clickOutsideHandler = null;
  constructor(e, t) {
    this.root = e, this.engine = t;
  }
  open(e, t, a) {
    this.position = { x: e, y: t }, this.currentUrl = a || "", this.hasExistingLink = !!a, this.isOpen = !0, this.render(), this.bindClickOutside(), setTimeout(() => {
      const n = this.container?.querySelector(".link-input");
      n?.focus(), n && this.currentUrl && n.select();
    }, 0);
  }
  close() {
    this.isOpen = !1, this.unbindClickOutside(), this.container && (this.container.remove(), this.container = null);
  }
  getIsOpen() {
    return this.isOpen;
  }
  render() {
    if (!this.isOpen) return;
    this.container || (this.container = document.createElement("div"), this.container.className = "link-editor", this.root.querySelector(".editor-body")?.appendChild(this.container));
    const e = this.root.querySelector(".editor-body");
    if (e) {
      const o = e.getBoundingClientRect(), d = Math.min(this.position.x, o.width - 320);
      this.container.style.left = Math.max(0, d) + "px", this.container.style.top = this.position.y + "px";
    }
    this.container.innerHTML = `
      <div class="link-row">
        ${r("Globe", 14)}
        <input class="link-input" type="url" placeholder="https://example.com" value="${this.escapeAttr(this.currentUrl)}">
        <button class="link-apply" title="Apply">${r("Check", 14)}</button>
        ${this.hasExistingLink ? `<button class="link-unlink" title="Remove Link">${r("LinkBreak", 14)}</button>` : ""}
      </div>
    `;
    const t = this.container.querySelector(".link-input"), a = this.container.querySelector(".link-apply"), n = this.container.querySelector(".link-unlink"), s = () => {
      let o = t.value.trim();
      o && (!o.startsWith("http://") && !o.startsWith("https://") && !o.startsWith("mailto:") && (o = "https://" + o), this.engine.focus(), this.engine.link(o), this.close());
    };
    a?.addEventListener("mousedown", (o) => {
      o.preventDefault(), s();
    }), t?.addEventListener("keydown", (o) => {
      o.key === "Enter" ? (o.preventDefault(), s()) : o.key === "Escape" && (o.preventDefault(), this.close(), this.engine.focus());
    }), n?.addEventListener("mousedown", (o) => {
      o.preventDefault(), this.engine.focus(), this.engine.unlink(), this.close();
    });
  }
  bindClickOutside() {
    this.clickOutsideHandler = (e) => {
      this.container && !this.container.contains(e.target) && this.close();
    }, setTimeout(() => {
      this.root.addEventListener("mousedown", this.clickOutsideHandler);
    }, 0);
  }
  unbindClickOutside() {
    this.clickOutsideHandler && (this.root.removeEventListener("mousedown", this.clickOutsideHandler), this.clickOutsideHandler = null);
  }
  escapeAttr(e) {
    return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
}
class Y {
  root;
  engine;
  container = null;
  isOpen = !1;
  selectedImage = null;
  seoData = E();
  onCloseCallback = null;
  constructor(e, t) {
    this.root = e, this.engine = t;
  }
  open(e, t) {
    this.selectedImage = e, this.onCloseCallback = t || null, this.seoData = {
      alt: e.alt || "",
      title: e.title || "",
      caption: e.closest("figure")?.querySelector("figcaption")?.textContent || "",
      description: e.getAttribute("data-description") || "",
      align: this.detectAlign(e),
      size: this.detectSize(e),
      linkUrl: (e.parentElement?.tagName === "A" ? e.parentElement.href : "") || ""
    }, this.isOpen = !0, this.render();
  }
  close() {
    this.isOpen = !1, this.selectedImage = null, this.container && (this.container.remove(), this.container = null), this.onCloseCallback?.();
  }
  getIsOpen() {
    return this.isOpen;
  }
  detectAlign(e) {
    const t = e.closest("figure");
    if (!t) return "center";
    const a = t.style.textAlign;
    return a === "left" ? "left" : a === "right" ? "right" : "center";
  }
  detectSize(e) {
    const t = e.style.maxWidth;
    if (t) {
      const a = parseInt(t, 10);
      if (!isNaN(a)) return a;
    }
    return 100;
  }
  render() {
    if (!this.isOpen || !this.selectedImage) return;
    this.container || (this.container = document.createElement("div"), this.container.className = "image-panel", this.root.querySelector(".editor-body")?.appendChild(this.container));
    const e = this.seoData, t = this.computeSeoChecks(e);
    this.container.innerHTML = `
      <div class="ip-header">
        <span class="ip-title">${r("Image", 16)} Image Settings</span>
        <button class="icon-btn" data-action="close">${r("X", 16)}</button>
      </div>
      <div class="ip-body">
        <div class="ip-section">
          <label class="ip-label">${r("TextAlignLeft", 12)} Alt Text <span style="color:var(--danger)">*</span></label>
          <input class="ip-input" data-field="alt" placeholder="Describe this image..." value="${this.esc(e.alt)}">
        </div>
        <div class="ip-section">
          <label class="ip-label">Title</label>
          <input class="ip-input" data-field="title" placeholder="Image title" value="${this.esc(e.title)}">
        </div>
        <div class="ip-section">
          <label class="ip-label">Caption</label>
          <input class="ip-input" data-field="caption" placeholder="Caption text" value="${this.esc(e.caption)}">
        </div>
        <div class="ip-section">
          <label class="ip-label">Description</label>
          <textarea class="ip-textarea" data-field="description" placeholder="Long description for accessibility">${this.esc(e.description)}</textarea>
        </div>
        <div class="ip-section">
          <label class="ip-label">${r("Link", 12)} Link URL</label>
          <input class="ip-input" data-field="linkUrl" placeholder="https://..." value="${this.esc(e.linkUrl)}">
        </div>
        <div class="ip-section">
          <label class="ip-label">Alignment</label>
          <div class="ip-align-row">
            <button class="ip-align-btn${e.align === "left" ? " active" : ""}" data-align="left">${r("TextAlignLeft", 14)} Left</button>
            <button class="ip-align-btn${e.align === "center" ? " active" : ""}" data-align="center">${r("TextAlignCenter", 14)} Center</button>
            <button class="ip-align-btn${e.align === "right" ? " active" : ""}" data-align="right">${r("TextAlignRight", 14)} Right</button>
            <button class="ip-align-btn${e.align === "full" ? " active" : ""}" data-align="full">${r("ArrowsOutSimple", 14)} Full</button>
          </div>
        </div>
        <div class="ip-section">
          <label class="ip-label">Size</label>
          <div class="ip-size-row">
            <button class="ip-size-btn${e.size === 25 ? " active" : ""}" data-size="25">25%</button>
            <button class="ip-size-btn${e.size === 50 ? " active" : ""}" data-size="50">50%</button>
            <button class="ip-size-btn${e.size === 75 ? " active" : ""}" data-size="75">75%</button>
            <button class="ip-size-btn${e.size === 100 ? " active" : ""}" data-size="100">100%</button>
          </div>
        </div>
        <div class="ip-section">
          <div class="ip-seo">
            <div class="ip-seo-title">${r("MagnifyingGlass", 12)} SEO Checklist</div>
            ${t.map((a) => `
              <div class="seo-check">
                <span class="${a.pass ? "pass" : "warn"}">${a.pass ? r("CheckCircle", 14) : r("Warning", 14)}</span>
                ${a.label}
              </div>
            `).join("")}
          </div>
        </div>
      </div>
      <div class="ip-footer">
        <button class="ip-save" data-action="save">${r("FloppyDisk", 14)} Save</button>
        <button class="ip-delete" data-action="delete">${r("Trash", 14)} Remove</button>
      </div>
    `, this.bindEvents();
  }
  bindEvents() {
    this.container && (this.container.querySelectorAll(".ip-input, .ip-textarea").forEach((e) => {
      e.addEventListener("input", () => {
        const t = e.getAttribute("data-field");
        t && (this.seoData[t] = e.value, this.updateSeoChecks());
      });
    }), this.container.querySelectorAll(".ip-align-btn").forEach((e) => {
      e.addEventListener("mousedown", (t) => {
        t.preventDefault();
        const a = e.getAttribute("data-align");
        this.seoData.align = a, this.container?.querySelectorAll(".ip-align-btn").forEach((n) => n.classList.remove("active")), e.classList.add("active");
      });
    }), this.container.querySelectorAll(".ip-size-btn").forEach((e) => {
      e.addEventListener("mousedown", (t) => {
        t.preventDefault();
        const a = parseInt(e.getAttribute("data-size") || "100", 10);
        this.seoData.size = a, this.container?.querySelectorAll(".ip-size-btn").forEach((n) => n.classList.remove("active")), e.classList.add("active");
      });
    }), this.container.querySelector('[data-action="close"]')?.addEventListener("click", () => this.close()), this.container.querySelector('[data-action="save"]')?.addEventListener("mousedown", (e) => {
      e.preventDefault(), this.selectedImage && this.engine.updateImage(this.selectedImage, this.seoData), this.close();
    }), this.container.querySelector('[data-action="delete"]')?.addEventListener("mousedown", (e) => {
      e.preventDefault(), this.selectedImage && this.engine.deleteImage(this.selectedImage), this.close();
    }));
  }
  computeSeoChecks(e) {
    const t = e.linkUrl ? !e.linkUrl.startsWith("data:") : !0;
    return [
      { label: "Alt text is set", pass: e.alt.trim().length > 0 },
      { label: "Alt text is descriptive (10+ chars)", pass: e.alt.trim().length >= 10 },
      { label: "Title attribute is set", pass: e.title.trim().length > 0 },
      { label: "Caption is provided", pass: e.caption.trim().length > 0 },
      { label: "Description is provided", pass: e.description.trim().length > 0 },
      { label: "External URL (not base64)", pass: t }
    ];
  }
  updateSeoChecks() {
    const e = this.container?.querySelector(".ip-seo");
    if (!e) return;
    const t = e.querySelector(".ip-seo-title"), a = this.computeSeoChecks(this.seoData);
    t && (e.innerHTML = `
        <div class="ip-seo-title">${r("MagnifyingGlass", 12)} SEO Checklist</div>
        ${a.map((n) => `
          <div class="seo-check">
            <span class="${n.pass ? "pass" : "warn"}">${n.pass ? r("CheckCircle", 14) : r("Warning", 14)}</span>
            ${n.label}
          </div>
        `).join("")}
      `);
  }
  esc(e) {
    return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
}
function ee(i, e, t) {
  let a = i.querySelector(".sidebar");
  if (!e.sidebarOpen) {
    a && a.remove();
    return;
  }
  a || (a = document.createElement("aside"), a.className = "sidebar", i.querySelector(".editor-body")?.appendChild(a));
  const n = e.document, s = e.sidebarTab, o = n.slug || m(n.title) || "post-title", d = (n.metaTitle || n.title || "").length, l = (n.metaDescription || n.excerpt || "").length, c = Math.min(100, Math.round(d / 60 * 100)), u = Math.min(100, Math.round(l / 160 * 100)), p = d > 60 ? "var(--danger)" : d > 45 ? "var(--warning)" : "var(--success)", g = l > 160 ? "var(--danger)" : l > 120 ? "var(--warning)" : "var(--success)";
  a.innerHTML = `
    <div class="sb-header">
      <span class="sb-header-title">Post Settings</span>
      <button class="icon-btn" data-action="close-sidebar">${r("X", 16)}</button>
    </div>
    <div class="sb-tabs">
      <button class="sb-tab${s === "general" ? " active" : ""}" data-tab="general">General</button>
      <button class="sb-tab${s === "seo" ? " active" : ""}" data-tab="seo">SEO</button>
    </div>
    <div class="sb-body">
      ${s === "general" ? te(n, o) : ae(n, o, d, c, p, l, u, g)}
    </div>
  `, ne(a, e, t);
}
function te(i, e) {
  return `
    <div class="sb-section">
      <label class="sb-label">${r("Link", 12)} Permalink</label>
      <div class="sb-slug">
        <span class="sb-slug-prefix">/blog/</span>
        <input class="sb-slug-input" data-field="slug" value="${h(e)}" placeholder="post-title">
      </div>
    </div>
    <div class="sb-section">
      <label class="sb-label">${r("Folder", 12)} Category</label>
      <input class="sb-input" data-field="category" value="${h(i.category)}" placeholder="e.g. Trading Strategies">
    </div>
    <div class="sb-section">
      <label class="sb-label">${r("Tag", 12)} Tags</label>
      <div class="sb-tags">
        ${i.tags.map((t) => `
          <span class="sb-tag">${h(t)}<button data-remove-tag="${h(t)}">${r("X", 10)}</button></span>
        `).join("")}
      </div>
      <div class="sb-tag-add">
        <input placeholder="Add tag..." data-tag-input>
        <button data-action="add-tag">${r("Plus", 14)}</button>
      </div>
    </div>
    <div class="sb-section">
      <label class="sb-label">${r("TextAlignLeft", 12)} Excerpt</label>
      <textarea class="sb-textarea" data-field="excerpt" rows="3" placeholder="Brief summary for search results...">${h(i.excerpt)}</textarea>
    </div>
    <div class="sb-section">
      <label class="sb-label">${r("Eye", 12)} Visibility</label>
      <select class="sb-select" data-field="visibility">
        <option value="public"${i.visibility === "public" ? " selected" : ""}>Public</option>
        <option value="private"${i.visibility === "private" ? " selected" : ""}>Private</option>
        <option value="password"${i.visibility === "password" ? " selected" : ""}>Password Protected</option>
      </select>
    </div>
    <div class="sb-section">
      <label class="sb-label">${r("Image", 12)} Featured Image</label>
      ${i.featuredImage ? `<div class="sb-featured">
            <img src="${h(i.featuredImage)}" alt="Featured">
            <button class="sb-feat-remove" data-action="remove-featured">${r("Trash", 12)} Remove</button>
          </div>` : `<button class="sb-upload-btn" data-action="upload-featured">${r("Image", 16)} Upload Featured Image</button>`}
    </div>
  `;
}
function ae(i, e, t, a, n, s, o, d) {
  const l = i.metaTitle || i.title || "Post Title", c = i.metaDescription || i.excerpt || "Add a meta description for search engine previews...", u = `yourdomain.com/blog/${e}`;
  return `
    <div class="sb-section">
      <label class="sb-label">${r("MagnifyingGlass", 12)} Google Preview</label>
      <div class="seo-preview">
        <div class="seo-url">${h(u)}</div>
        <div class="seo-title">${h(l)}</div>
        <div class="seo-desc">${h(c)}</div>
      </div>
    </div>
    <div class="sb-section">
      <label class="sb-label">Meta Title</label>
      <input class="sb-input" data-field="metaTitle" value="${h(i.metaTitle)}" placeholder="${h(i.title || "Enter meta title...")}">
      <div class="sb-char-count">${t}/60</div>
      <div class="sb-meta-bar"><div class="sb-meta-fill" style="width:${a}%;background:${n}"></div></div>
    </div>
    <div class="sb-section">
      <label class="sb-label">Meta Description</label>
      <textarea class="sb-textarea" data-field="metaDescription" rows="3" placeholder="Enter meta description...">${h(i.metaDescription)}</textarea>
      <div class="sb-char-count">${s}/160</div>
      <div class="sb-meta-bar"><div class="sb-meta-fill" style="width:${o}%;background:${d}"></div></div>
    </div>
  `;
}
function ne(i, e, t) {
  i.querySelector('[data-action="close-sidebar"]')?.addEventListener("click", () => t.onClose()), i.querySelectorAll(".sb-tab").forEach((o) => {
    o.addEventListener("click", () => {
      const d = o.getAttribute("data-tab");
      t.onTabChange(d);
    });
  }), i.querySelectorAll(".sb-input, .sb-textarea, .sb-select, .sb-slug-input").forEach((o) => {
    const d = () => {
      const l = o.getAttribute("data-field");
      if (!l) return;
      const c = o.value;
      l === "visibility" ? t.onUpdateDoc({ visibility: c }) : l === "slug" ? t.onUpdateDoc({ slug: m(c) }) : t.onUpdateDoc({ [l]: c });
    };
    o.addEventListener("input", d), o.addEventListener("change", d);
  }), i.querySelectorAll("[data-remove-tag]").forEach((o) => {
    o.addEventListener("click", () => {
      const d = o.getAttribute("data-remove-tag");
      d && t.onRemoveTag(d);
    });
  });
  const a = i.querySelector("[data-tag-input]"), n = i.querySelector('[data-action="add-tag"]'), s = () => {
    if (!a) return;
    const o = a.value.trim();
    o && !e.document.tags.includes(o) && t.onAddTag(o), a.value = "";
  };
  n?.addEventListener("click", s), a?.addEventListener("keydown", (o) => {
    o.key === "Enter" && (o.preventDefault(), s());
  }), i.querySelector('[data-action="upload-featured"]')?.addEventListener("click", () => t.onFeaturedImageUpload()), i.querySelector('[data-action="remove-featured"]')?.addEventListener("click", () => t.onRemoveFeaturedImage());
}
function h(i) {
  return i.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function ie(i, e, t) {
  let a = i.querySelector(".topbar");
  if (!a) {
    a = document.createElement("div"), a.className = "topbar";
    const c = i.querySelector(".editor-shell");
    c && c.prepend(a);
  }
  const n = e.document, s = oe(e.saveState), o = re(e.saveState, e.lastSaved), d = le(e.saveState), l = e.theme === "dark" ? r("Sun", 16) : r("Moon", 16);
  a.innerHTML = `
    <div class="topbar-left">
      <input class="title-input" type="text" placeholder="Post title..." value="${ue(n.title)}" data-title-input>
      <span class="topbar-stat">${r("Clock", 12)} ${e.wordCount} words · ${e.readingTime} min read</span>
    </div>
    <div class="topbar-right">
      <span class="save-status">
        <span class="${d}">${s}</span>
        <span class="${d}">${o}</span>
      </span>
      <div class="status-dropdown">
        <button class="status-btn" data-toggle-status>
          <span class="status-dot ${n.status}"></span>
          ${ce(n.status)}
          ${r("CaretDown", 10)}
        </button>
        <div class="status-menu hidden" data-status-menu>
          <button class="status-menu-item" data-status="draft"><span class="status-dot draft"></span> Draft</button>
          <button class="status-menu-item" data-status="published"><span class="status-dot published"></span> Published</button>
          <button class="status-menu-item" data-status="scheduled"><span class="status-dot scheduled"></span> Scheduled</button>
        </div>
      </div>
      <button class="icon-btn" data-action="preview" title="Preview">${r("Eye", 16)}</button>
      <button class="icon-btn" data-action="theme" title="Toggle Theme">${l}</button>
      <button class="icon-btn" data-action="settings" title="Settings">${r("GearSix", 16)}</button>
    </div>
  `, se(a, t, i);
}
function se(i, e, t) {
  const a = i.querySelector("[data-title-input]");
  a?.addEventListener("input", () => {
    e.onTitleChange(a.value);
  });
  const n = i.querySelector("[data-toggle-status]"), s = i.querySelector("[data-status-menu]");
  n?.addEventListener("click", (d) => {
    d.stopPropagation(), s?.classList.toggle("hidden");
  }), i.querySelectorAll("[data-status]").forEach((d) => {
    d.addEventListener("click", () => {
      const l = d.getAttribute("data-status");
      e.onStatusChange(l), s?.classList.add("hidden");
    });
  }), i.querySelector('[data-action="preview"]')?.addEventListener("click", () => e.onPreview()), i.querySelector('[data-action="theme"]')?.addEventListener("click", () => e.onThemeToggle()), i.querySelector('[data-action="settings"]')?.addEventListener("click", () => e.onToggleSidebar());
  const o = (d) => {
    i.querySelector(".status-dropdown")?.contains(d.target) || s?.classList.add("hidden");
  };
  t.addEventListener("click", o);
}
function oe(i) {
  switch (i) {
    case "saving":
      return `<span class="spin">${r("SpinnerGap", 12)}</span>`;
    case "saved":
      return r("CheckCircle", 12);
    case "error":
      return r("Warning", 12);
    default:
      return "";
  }
}
function re(i, e) {
  switch (i) {
    case "saving":
      return "Saving...";
    case "saved":
      return e ? `Saved ${de(e)}` : "Saved";
    case "error":
      return "Save failed";
    default:
      return "";
  }
}
function le(i) {
  switch (i) {
    case "saving":
      return "saving";
    case "saved":
      return "saved";
    case "error":
      return "error";
    default:
      return "";
  }
}
function de(i) {
  const e = i.getHours().toString().padStart(2, "0"), t = i.getMinutes().toString().padStart(2, "0");
  return `${e}:${t}`;
}
function ce(i) {
  return i.charAt(0).toUpperCase() + i.slice(1);
}
function ue(i) {
  return i.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const he = [
  { mode: "visual", label: "Visual", iconName: "CursorText" },
  { mode: "html", label: "HTML", iconName: "FileCode" },
  { mode: "markdown", label: "Markdown", iconName: "MarkdownLogo" },
  { mode: "split", label: "Split", iconName: "Columns" }
];
function pe(i, e, t) {
  let a = i.querySelector(".statusbar");
  a || (a = document.createElement("div"), a.className = "statusbar", i.querySelector(".editor-shell")?.appendChild(a));
  const n = ge(e.selection.blockType);
  a.innerHTML = `
    <div class="sb-left">
      <span class="sb-info">${e.charCount} chars</span>
      <span class="sb-info">${n}</span>
    </div>
    <div class="sb-right">
      ${he.map((s) => `
        <button class="sb-mode${e.viewMode === s.mode ? " active" : ""}" data-viewmode="${s.mode}">
          ${r(s.iconName, 12)} ${s.label}
        </button>
      `).join("")}
    </div>
  `, a.querySelectorAll("[data-viewmode]").forEach((s) => {
    s.addEventListener("click", () => {
      const o = s.getAttribute("data-viewmode");
      t.onViewModeChange(o);
    });
  });
}
function ge(i) {
  return {
    paragraph: "Paragraph",
    h1: "Heading 1",
    h2: "Heading 2",
    h3: "Heading 3",
    h4: "Heading 4",
    blockquote: "Blockquote",
    code: "Code Block",
    ul: "Bullet List",
    ol: "Numbered List",
    hr: "Divider",
    "callout-info": "Info Callout",
    "callout-warning": "Warning Callout",
    "callout-success": "Success Callout"
  }[i] || "Paragraph";
}
class be {
  posts = /* @__PURE__ */ new Map();
  categories = ["Trading Strategies", "Market Analysis", "Options", "Technical Analysis", "Education"];
  tags = ["swings", "options", "stocks", "breakout", "momentum", "earnings"];
  imageCounter = 0;
  async savePost(e) {
    const t = {
      ...e,
      updatedAt: /* @__PURE__ */ new Date()
    };
    return this.posts.set(t.id, t), t;
  }
  async loadPost(e) {
    return this.posts.get(e) ?? null;
  }
  async deletePost(e) {
    return this.posts.delete(e);
  }
  async uploadImage(e) {
    this.imageCounter++;
    const t = `img_${this.imageCounter}_${Date.now()}`;
    return { url: URL.createObjectURL(e), id: t };
  }
  async getCategories() {
    return [...this.categories];
  }
  async getTags() {
    return [...this.tags];
  }
}
const T = "https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Open+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Roboto:wght@400;500;700&family=Source+Code+Pro:wght@400;500;600&display=swap";
class fe extends HTMLElement {
  static get observedAttributes() {
    return ["theme", "autosave", "placeholder", "readonly"];
  }
  shadow;
  engine;
  state;
  adapter;
  autosaveTimer = null;
  autosaveMs = 0;
  editorContentEl = null;
  htmlTextarea = null;
  slashMenu;
  linkEditor;
  imagePanel;
  fileInput = null;
  featuredFileInput = null;
  renderScheduled = !1;
  constructor() {
    super(), this.shadow = this.attachShadow({ mode: "open" }), this.adapter = new be();
  }
  connectedCallback() {
    this.injectGoogleFonts();
    const e = {
      theme: this.getAttribute("theme") || "dark",
      autosave: parseInt(this.getAttribute("autosave") || "0", 10),
      placeholder: this.getAttribute("placeholder") || "Start writing, or type / for commands...",
      readonly: this.hasAttribute("readonly")
    };
    this.autosaveMs = e.autosave ?? 0, this.state = $(e), this.buildShell(e), this.engine = new _(this.shadow), this.slashMenu = new Q(this.shadow, this.engine, () => this.triggerImageUpload()), this.linkEditor = new X(this.shadow, this.engine), this.imagePanel = new Y(this.shadow, this.engine), this.editorContentEl && this.engine.attach(this.editorContentEl), this.engine.onLinkTrigger = () => {
      const t = this.getSelection();
      if (!t || t.rangeCount === 0) return;
      const n = t.getRangeAt(0).getBoundingClientRect(), s = this.shadow.querySelector(".editor-body")?.getBoundingClientRect();
      s && this.linkEditor.open(
        n.left - s.left,
        n.bottom - s.top + 4,
        this.state.selection.linkUrl
      );
    }, this.engine.onSlashTrigger = (t, a) => {
      this.slashMenu.open(t, a);
    }, this.engine.onSlashClose = () => {
      this.slashMenu.getIsOpen() && this.slashMenu.close();
    }, this.engine.onSave = () => {
      this.save();
    }, this.engine.onSavePublish = () => {
      this.state.document.status = "published", this.save();
    }, this.engine.onImageClick = (t) => {
      this.imagePanel.open(t, () => {
        this.scheduleRender();
      });
    }, this.engine.onChange(() => {
      this.syncContentToState(), this.scheduleRender(), this.emitEvent("blog-editor:change", {
        content: this.state.document.content,
        wordCount: this.state.wordCount,
        charCount: this.state.charCount
      }), this.scheduleAutosave();
    }), this.renderAll(), this.emitEvent("blog-editor:ready", {});
  }
  disconnectedCallback() {
    this.engine?.detach(), this.autosaveTimer && clearTimeout(this.autosaveTimer);
  }
  attributeChangedCallback(e, t, a) {
    if (this.state)
      switch (e) {
        case "theme":
          this.setTheme(a || "dark");
          break;
        case "autosave":
          this.autosaveMs = parseInt(a || "0", 10);
          break;
        case "placeholder":
          this.editorContentEl && this.editorContentEl.setAttribute("data-placeholder", a || "");
          break;
        case "readonly":
          this.editorContentEl && (this.editorContentEl.contentEditable = a !== null ? "false" : "true");
          break;
      }
  }
  // ── Public API ──────────────────────────────────────────
  getContent() {
    return this.engine?.getHTML() ?? "";
  }
  setContent(e) {
    this.engine?.setHTML(e), this.syncContentToState(), this.scheduleRender();
  }
  getDocument() {
    return { ...this.state.document };
  }
  setDocument(e) {
    this.state.document = { ...e }, this.editorContentEl && e.content && (this.editorContentEl.innerHTML = e.content), this.syncContentToState(), this.renderAll();
  }
  setAdapter(e) {
    this.adapter = e;
  }
  async save() {
    this.state.document.content = this.engine?.getHTML() ?? "", this.state.document.updatedAt = /* @__PURE__ */ new Date(), this.state.saveState = "saving", this.scheduleRender();
    try {
      const e = await this.adapter.savePost(this.state.document);
      this.state.document = e, this.state.saveState = "saved", this.state.lastSaved = /* @__PURE__ */ new Date(), this.emitEvent("blog-editor:save-success", { document: e }), this.emitEvent("blog-editor:save", { document: e });
    } catch (e) {
      this.state.saveState = "error", this.emitEvent("blog-editor:save-error", { error: e });
    }
    return this.scheduleRender(), this.state.document;
  }
  focus() {
    this.engine?.focus();
  }
  setTheme(e) {
    this.state.theme = e, this.setAttribute("theme", e), this.emitEvent("blog-editor:theme-change", { theme: e }), this.scheduleRender();
  }
  // ── Internal ────────────────────────────────────────────
  buildShell(e) {
    const t = document.createElement("style");
    t.textContent = L, this.shadow.appendChild(t);
    const a = document.createElement("div");
    a.className = "editor-shell", this.shadow.appendChild(a);
    const n = document.createElement("div");
    n.className = "editor-body", a.appendChild(n);
    const s = document.createElement("div");
    s.className = "editor-pane visual", n.appendChild(s);
    const o = document.createElement("div");
    o.className = "editor-content", o.contentEditable = e.readonly ? "false" : "true", o.setAttribute("spellcheck", "true"), o.setAttribute("data-placeholder", e.placeholder || "Start writing, or type / for commands..."), s.appendChild(o), this.editorContentEl = o;
    const d = document.createElement("div");
    d.className = "editor-pane code hidden", n.appendChild(d);
    const l = document.createElement("textarea");
    l.className = "code-view", l.spellcheck = !1, d.appendChild(l), this.htmlTextarea = l, l.addEventListener("input", () => {
      (this.state.viewMode === "html" || this.state.viewMode === "split") && this.engine?.setHTML(l.value);
    }), this.fileInput = document.createElement("input"), this.fileInput.type = "file", this.fileInput.accept = "image/*", this.fileInput.style.display = "none", a.appendChild(this.fileInput), this.fileInput.addEventListener("change", () => {
      const c = this.fileInput?.files?.[0];
      c && (this.handleImageFile(c), this.fileInput.value = "");
    }), this.featuredFileInput = document.createElement("input"), this.featuredFileInput.type = "file", this.featuredFileInput.accept = "image/*", this.featuredFileInput.style.display = "none", a.appendChild(this.featuredFileInput), this.featuredFileInput.addEventListener("change", () => {
      const c = this.featuredFileInput?.files?.[0];
      if (!c) return;
      const u = new FileReader();
      u.onload = (p) => {
        const g = p.target?.result;
        g && (this.state.document.featuredImage = g, this.scheduleRender());
      }, u.readAsDataURL(c), this.featuredFileInput.value = "";
    });
  }
  handleImageFile(e) {
    this.emitEvent("blog-editor:image-upload", { file: e });
    const t = new FileReader();
    t.onload = (a) => {
      const n = a.target?.result;
      if (n) {
        const s = this.engine.insertImage(n, {
          alt: e.name.replace(/\.[^.]+$/, "")
        });
        s && this.imagePanel.open(s);
      }
    }, t.readAsDataURL(e);
  }
  triggerImageUpload() {
    this.fileInput?.click();
  }
  syncContentToState() {
    const e = this.engine?.getHTML() ?? "";
    this.state.document.content = e, this.state.wordCount = Z(e), this.state.charCount = I(e), this.state.readingTime = R(this.state.wordCount), this.state.selection = this.engine?.getSelection() ?? this.state.selection, this.htmlTextarea && (this.state.viewMode === "html" || this.state.viewMode === "split") && document.activeElement !== this.htmlTextarea && this.shadow.activeElement !== this.htmlTextarea && (this.htmlTextarea.value = e);
  }
  scheduleRender() {
    this.renderScheduled || (this.renderScheduled = !0, requestAnimationFrame(() => {
      this.renderScheduled = !1, this.renderAll();
    }));
  }
  renderAll() {
    this.engine?.updateSelectionState(), this.state.selection = this.engine?.getSelection() ?? this.state.selection, ie(this.shadow, this.state, {
      onTitleChange: (e) => {
        this.state.document.title = e, this.state.document.slug = m(e), this.scheduleRender();
      },
      onStatusChange: (e) => {
        this.state.document.status = e, this.scheduleRender();
      },
      onThemeToggle: () => {
        this.setTheme(this.state.theme === "dark" ? "light" : "dark");
      },
      onPreview: () => {
        const e = window.open("", "_blank");
        e && (e.document.write(`<!DOCTYPE html><html><head><title>${this.state.document.title || "Preview"}</title>
            <link href="${T}" rel="stylesheet">
            <style>body{font-family:'Instrument Serif',Georgia,serif;max-width:740px;margin:0 auto;padding:40px;font-size:18px;line-height:1.75;color:#1a1a1a;}h1,h2,h3,h4{font-family:'DM Sans',sans-serif;}pre{background:#f5f5f5;padding:16px;border-radius:8px;overflow-x:auto;font-family:'JetBrains Mono',monospace;font-size:14px;}code{background:#f5f5f5;padding:2px 6px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:0.875em;}blockquote{border-left:4px solid #6366f1;padding:0.75em 1.25em;margin:1em 0;font-style:italic;color:#666;}table{width:100%;border-collapse:collapse;}th,td{border:1px solid #e5e7eb;padding:8px 12px;text-align:left;}th{background:#f9fafb;font-weight:600;}img{max-width:100%;height:auto;border-radius:8px;}figure{margin:1.5rem 0;}figcaption{text-align:center;font-size:13px;color:#999;margin-top:8px;font-style:italic;}</style></head><body>${this.state.document.content}</body></html>`), e.document.close());
      },
      onToggleSidebar: () => {
        this.state.sidebarOpen = !this.state.sidebarOpen, this.scheduleRender();
      }
    }), K(this.shadow, this.state.selection, this.engine, () => this.triggerImageUpload()), this.updateViewPanes(), ee(this.shadow, this.state, {
      onClose: () => {
        this.state.sidebarOpen = !1, this.scheduleRender();
      },
      onUpdateDoc: (e) => {
        Object.assign(this.state.document, e), this.scheduleRender();
      },
      onAddTag: (e) => {
        this.state.document.tags.includes(e) || (this.state.document.tags = [...this.state.document.tags, e], this.scheduleRender());
      },
      onRemoveTag: (e) => {
        this.state.document.tags = this.state.document.tags.filter((t) => t !== e), this.scheduleRender();
      },
      onFeaturedImageUpload: () => {
        this.featuredFileInput?.click();
      },
      onRemoveFeaturedImage: () => {
        this.state.document.featuredImage = null, this.scheduleRender();
      },
      onTabChange: (e) => {
        this.state.sidebarTab = e, this.scheduleRender();
      }
    }), pe(this.shadow, this.state, {
      onViewModeChange: (e) => {
        this.state.viewMode = e, this.syncContentToState(), this.scheduleRender();
      }
    });
  }
  updateViewPanes() {
    const e = this.shadow.querySelector(".editor-pane.visual"), t = this.shadow.querySelector(".editor-pane.code"), a = this.shadow.querySelector(".editor-body");
    if (!e || !t || !a) return;
    const n = this.state.viewMode;
    e.classList.toggle("hidden", n === "html" || n === "markdown"), t.classList.toggle("hidden", n === "visual"), a.classList.toggle("split", n === "split"), n === "html" || n === "split" ? this.htmlTextarea && (this.htmlTextarea.value = this.engine?.getHTML() ?? "", this.htmlTextarea.readOnly = !1) : n === "markdown" && this.htmlTextarea && (this.htmlTextarea.value = this.htmlToMarkdown(this.engine?.getHTML() ?? ""), this.htmlTextarea.readOnly = !0);
  }
  htmlToMarkdown(e) {
    let t = e;
    return t = t.replace(/<h1[^>]*>(.*?)<\/h1>/gi, `# $1

`), t = t.replace(/<h2[^>]*>(.*?)<\/h2>/gi, `## $1

`), t = t.replace(/<h3[^>]*>(.*?)<\/h3>/gi, `### $1

`), t = t.replace(/<h4[^>]*>(.*?)<\/h4>/gi, `#### $1

`), t = t.replace(/<p[^>]*>(.*?)<\/p>/gi, `$1

`), t = t.replace(/<strong[^>]*>(.*?)<\/strong>/gi, "**$1**"), t = t.replace(/<b[^>]*>(.*?)<\/b>/gi, "**$1**"), t = t.replace(/<em[^>]*>(.*?)<\/em>/gi, "*$1*"), t = t.replace(/<i[^>]*>(.*?)<\/i>/gi, "*$1*"), t = t.replace(/<u[^>]*>(.*?)<\/u>/gi, "__$1__"), t = t.replace(/<s[^>]*>(.*?)<\/s>/gi, "~~$1~~"), t = t.replace(/<strike[^>]*>(.*?)<\/strike>/gi, "~~$1~~"), t = t.replace(/<code[^>]*>(.*?)<\/code>/gi, "`$1`"), t = t.replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, "[$2]($1)"), t = t.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*\/?>/gi, "![$2]($1)"), t = t.replace(/<blockquote[^>]*>(.*?)<\/blockquote>/gi, `> $1

`), t = t.replace(/<hr[^>]*\/?>/gi, `---

`), t = t.replace(/<br[^>]*\/?>/gi, `
`), t = t.replace(/<li[^>]*>(.*?)<\/li>/gi, `- $1
`), t = t.replace(/<\/?(ul|ol|li|div|span|figure|figcaption|pre|table|thead|tbody|tr|th|td|mark|sup|sub)[^>]*>/gi, ""), t = t.replace(/\n{3,}/g, `

`), t.trim();
  }
  scheduleAutosave() {
    this.autosaveMs <= 0 || (this.autosaveTimer && clearTimeout(this.autosaveTimer), this.autosaveTimer = setTimeout(() => {
      this.save();
    }, this.autosaveMs));
  }
  injectGoogleFonts() {
    if (document.querySelector('link[href*="fonts.googleapis.com"][data-blog-editor]')) return;
    const e = document.createElement("link");
    e.rel = "stylesheet", e.href = T, e.setAttribute("data-blog-editor", ""), document.head.appendChild(e);
  }
  getSelection() {
    const e = this.shadow;
    return typeof e.getSelection == "function" ? e.getSelection() : document.getSelection();
  }
  emitEvent(e, t) {
    this.dispatchEvent(new CustomEvent(e, {
      detail: t,
      bubbles: !0,
      composed: !0
    }));
  }
}
class ve {
  baseUrl;
  headers;
  endpoints;
  constructor(e) {
    this.baseUrl = e.baseUrl.replace(/\/$/, ""), this.headers = {
      "Content-Type": "application/json",
      ...e.headers || {}
    }, this.endpoints = {
      posts: e.endpoints?.posts ?? "/posts",
      media: e.endpoints?.media ?? "/media",
      categories: e.endpoints?.categories ?? "/categories",
      tags: e.endpoints?.tags ?? "/tags"
    };
  }
  async savePost(e) {
    const t = `${this.baseUrl}${this.endpoints.posts}${e.id ? `/${e.id}` : ""}`, a = e.id ? "PUT" : "POST", n = await fetch(t, {
      method: a,
      headers: this.headers,
      body: JSON.stringify(e)
    });
    if (!n.ok)
      throw new Error(`Save failed: ${n.status} ${n.statusText}`);
    return await n.json();
  }
  async loadPost(e) {
    const t = `${this.baseUrl}${this.endpoints.posts}/${e}`, a = await fetch(t, {
      method: "GET",
      headers: this.headers
    });
    if (a.status === 404) return null;
    if (!a.ok)
      throw new Error(`Load failed: ${a.status} ${a.statusText}`);
    return await a.json();
  }
  async deletePost(e) {
    const t = `${this.baseUrl}${this.endpoints.posts}/${e}`, a = await fetch(t, {
      method: "DELETE",
      headers: this.headers
    });
    if (!a.ok)
      throw new Error(`Delete failed: ${a.status} ${a.statusText}`);
    return !0;
  }
  async uploadImage(e) {
    const t = `${this.baseUrl}${this.endpoints.media}`, a = new FormData();
    a.append("file", e);
    const n = { ...this.headers };
    delete n["Content-Type"];
    const s = await fetch(t, {
      method: "POST",
      headers: n,
      body: a
    });
    if (!s.ok)
      throw new Error(`Upload failed: ${s.status} ${s.statusText}`);
    return await s.json();
  }
  async getCategories() {
    const e = `${this.baseUrl}${this.endpoints.categories}`, t = await fetch(e, {
      method: "GET",
      headers: this.headers
    });
    if (!t.ok)
      throw new Error(`Categories fetch failed: ${t.status} ${t.statusText}`);
    return await t.json();
  }
  async getTags() {
    const e = `${this.baseUrl}${this.endpoints.tags}`, t = await fetch(e, {
      method: "GET",
      headers: this.headers
    });
    if (!t.ok)
      throw new Error(`Tags fetch failed: ${t.status} ${t.statusText}`);
    return await t.json();
  }
}
function me(i = "blog-editor") {
  customElements.get(i) || customElements.define(i, fe);
}
me();
export {
  fe as BlogEditorElement,
  _ as EditorEngine,
  be as MemoryAdapter,
  ve as RestAdapter,
  me as register
};
//# sourceMappingURL=blog-editor.js.map
