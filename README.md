# @explosive-swings/blog-editor

A **framework-agnostic blog editor** packaged as a single **Web Component** (`<blog-editor>`). Drop it into any frontend — SvelteKit, React, Next.js, Vue, Nuxt, Astro, vanilla HTML, WordPress themes. One `<script>` tag, one custom element, works everywhere.

Built for **Explosive Swings / Revolution Trading Pros** — serving 18,000+ active traders.

## Features

- **Zero runtime dependencies** — pure TypeScript + Web APIs
- **Shadow DOM encapsulation** — styles never leak, host styles never break the editor
- **Rich text editing** — bold, italic, underline, strikethrough, code, highlight, superscript, subscript, links
- **Block types** — headings (H1–H4), blockquote, code blocks, bullet/numbered lists, horizontal rules, callouts (info/warning/success), tables
- **Image SEO panel** — alt text, title, caption, description, alignment, sizing, live SEO checklist
- **Slash commands** — type `/` for quick block insertion
- **Markdown shortcuts** — `#`, `##`, `>`, `-`, `1.`, `` ``` ``, `---`
- **30+ keyboard shortcuts** — Cmd/Ctrl+B/I/U/K/Z/S/E and more
- **Undo/Redo** — snapshot-based history (80 entries, 350ms debounce)
- **4 view modes** — Visual, HTML, Markdown (read-only), Split
- **Dark/light themes** — runtime switchable
- **Autosave** — configurable debounce interval
- **Post settings sidebar** — slug, category, tags, excerpt, visibility, featured image, SEO meta
- **Backend adapter pattern** — plug in any backend (REST, Supabase, WordPress, etc.)
- **Custom events** — listen for save, change, image upload, theme change

## Quick Start

### Vanilla HTML (CDN / script tag)

```html
<script src="path/to/blog-editor.umd.js"></script>
<blog-editor theme="dark" autosave="3000"></blog-editor>

<script>
  const editor = document.querySelector('blog-editor');
  editor.addEventListener('blog-editor:save', (e) => {
    console.log('Saved:', e.detail.document);
  });
</script>
```

### ES Module

```js
import '@explosive-swings/blog-editor';

// or with named exports:
import { BlogEditorElement, RestAdapter } from '@explosive-swings/blog-editor';
```

### SvelteKit

```svelte
<script>
  import '@explosive-swings/blog-editor';
</script>

<blog-editor theme="dark" autosave="3000" on:blog-editor:save={handleSave} />
```

### React

```tsx
import '@explosive-swings/blog-editor';

export default function Editor() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const handler = (e) => console.log('Saved:', e.detail);
    el?.addEventListener('blog-editor:save', handler);
    return () => el?.removeEventListener('blog-editor:save', handler);
  }, []);

  return <blog-editor ref={ref} theme="dark" autosave="3000" />;
}
```

## Attributes

| Attribute     | Type     | Default                                  | Description                     |
|---------------|----------|------------------------------------------|---------------------------------|
| `theme`       | string   | `"dark"`                                 | `"dark"` or `"light"`          |
| `autosave`    | number   | `0`                                      | Autosave interval in ms (0=off) |
| `placeholder` | string   | `"Start writing, or type / for commands..."` | Editor placeholder text    |
| `readonly`    | boolean  | `false`                                  | Disable editing                 |

## Public API

```ts
const editor = document.querySelector('blog-editor');

editor.getContent();                   // returns HTML string
editor.setContent('<p>Hello</p>');     // set editor HTML
editor.getDocument();                  // returns PostDocument
editor.setDocument(doc);               // load a full document
editor.setAdapter(new RestAdapter({    // configure backend
  baseUrl: 'https://api.yoursite.com',
  headers: { 'Authorization': 'Bearer ...' },
}));
editor.save();                         // trigger save
editor.focus();                        // focus the editor
editor.setTheme('light');              // switch theme
```

## Custom Events

| Event                    | Detail                                      |
|--------------------------|---------------------------------------------|
| `blog-editor:ready`     | `{}`                                        |
| `blog-editor:change`    | `{ content, wordCount, charCount }`         |
| `blog-editor:save`      | `{ document: PostDocument }`                |
| `blog-editor:save-success` | `{ document: PostDocument }`             |
| `blog-editor:save-error`   | `{ error: Error }`                       |
| `blog-editor:image-upload`  | `{ file: File }`                        |
| `blog-editor:theme-change`  | `{ theme: 'dark' \| 'light' }`         |

## Backend Adapters

### MemoryAdapter (default)

In-memory storage for demos and testing. No network requests.

### RestAdapter

```ts
import { RestAdapter } from '@explosive-swings/blog-editor';

const adapter = new RestAdapter({
  baseUrl: 'https://api.yoursite.com',
  headers: { 'Authorization': 'Bearer YOUR_TOKEN' },
  endpoints: {
    posts: '/posts',
    media: '/media',
    categories: '/categories',
    tags: '/tags',
  },
});

editor.setAdapter(adapter);
```

## Development

```bash
pnpm install
pnpm dev       # starts Vite dev server with demo page
pnpm build     # builds ES + UMD bundles to dist/
pnpm preview   # preview the production build
```

## Build Output

```
dist/
├── blog-editor.js       # ES module
├── blog-editor.umd.js   # UMD (script tag)
└── index.d.ts            # TypeScript declarations
```

## License

MIT — Explosive Swings / Revolution Trading Pros
