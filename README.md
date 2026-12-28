# ghostlang.org

The website of the [Ghost](https://github.com/ghost-language/ghost) programming
language: a Next.js app, with its documents in `content/`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

- **`content/docs`, `content/posts`**: the documentation and the blog, in MDX.
  `content/navigation.json` orders the documentation. Tag Ghost code as
  `typescript`, which GitHub can highlight; the site reads the tag as Ghost.
- **`src/components/micro`**: the graphics. Each is drawn from the thing it is
  about: a file's minimap from its code, a post's bars from its paragraphs.
- **`src/lib/glyphs.js`**: the dot pictures, nine dots to a side.
- **`src/lib/rust-progress.js`**: the figures under "Ghost is moving to Rust".
  They are recorded by hand, and the file says how to measure them again.
- **`src/lib/releases.js`**: reads the latest builds from GitHub every hour. Set
  `GITHUB_TOKEN` to raise the rate limit.

`--glow` is the one accent colour. It marks the live thing in a graphic.
