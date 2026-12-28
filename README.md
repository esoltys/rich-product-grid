# Rich Product Grid

A product listing page built with Next.js, React and TypeScript, using the [Fake Store API](https://fakestoreapi.com/). It has:

- a responsive grid of product tiles
- a category filter
- infinite scrolling
- full-width content blocks between product rows, placed by a config file
- loading, empty and error states

## Run it locally

You need [Bun](https://bun.sh) and [Node.js](https://nodejs.org) 20.9 or later.

```bash
git clone https://github.com/esoltys/rich-product-grid.git
cd rich-product-grid
bun install
bun run dev
```

Then open <http://localhost:3000>. No API key or environment file is needed.

| Command | What it does |
| --- | --- |
| `bun run dev` | Starts the development server |
| `bun run test` | Runs the unit tests |
| `bun run lint` | Checks the code style |
| `bun run build` | Builds for production, including a type check |
| `bun run start` | Serves the production build |

## Move the banner

Open [`src/config/gridBlocks.ts`](src/config/gridBlocks.ts) and change `afterRow`:

```ts
{
  id: "discover-more",
  type: "promo-banner",
  afterRow: 2, // 0 is above the first row
  props: { title: "Discover more products" },
}
```

`afterRow` counts rows, not products, so the banner follows the same row at every screen width. Use a whole number. Add more entries to show more blocks.

## Add a new type of block

1. Write a component in `src/components/blocks/`, for example `SectionHeader.tsx`.
2. Add it to `blockTypes` in [`src/components/blocks/index.tsx`](src/components/blocks/index.tsx):

   ```ts
   const blockTypes = {
     "promo-banner": PromoBanner,
     "section-header": SectionHeader,
   };
   ```

3. Use `type: "section-header"` in the config.

The grid doesn't change. TypeScript takes the allowed `props` from the component, so a mistake in the config is a type error.

## How it works

```text
page.tsx                    fetches the products on the server
└─ ProductListing           holds the chosen category
   ├─ CategoryFilter
   └─ ProgressiveProductGrid   shows 8 products, then more on scroll
      └─ ProductGrid           arranges products and blocks in rows
         ├─ ProductTile
         └─ Block              picks the component for a block's type
```

- **Fetching:** [`products.ts`](src/lib/products.ts) is the only file that knows the API. It fetches when a page is requested and caches the result, so an API outage can't break the build.
- **Placement:** [`arrangeGrid.ts`](src/lib/arrangeGrid.ts) works out the order of products and blocks for a given number of columns. It is a plain function with unit tests, and knows nothing about block types.
- **Columns:** the stylesheet alone sets the number of columns. The page measures the grid instead of repeating the breakpoints in TypeScript.
- **Scrolling:** [`useProgressiveList.ts`](src/lib/useProgressiveList.ts) shows a growing slice of one list, so no product can appear twice.

The [closed issues](https://github.com/esoltys/rich-product-grid/issues?q=is%3Aissue+is%3Aclosed) record the options considered for each feature and why one was chosen.

## AI tools used

This project was built with [Claude Code](https://claude.com/product/claude-code), using the Claude Opus 5.6 model.

- **Planning:** Claude turned the requirements into five issues, each with acceptance criteria and a comparison of designs. A software design skill guided this step.
- **Building:** Claude wrote the code one issue at a time, each on its own branch with its own pull request. It read the installed Next.js documentation and a web standards guide first.
- **Checking:** Claude ran lint, type checks, tests and builds, and tried each feature in a browser. It faked API responses to see the loading, empty and error states.
- **Directing:** I set the scope, watched each feature in a live preview, asked for changes, and decided when to merge.

## Known limitations

- **All products are fetched at once.** The API has 20 products and no way to ask for page 2, so scrolling reveals products that are already loaded. A large catalogue would need an API with paging, and `useProgressiveList` is the main file that would change.
- **The banner can move once on small screens.** The server assumes 4 columns, and the page corrects this when it becomes interactive.
- **The chosen category isn't in the URL**, so a filtered page can't be shared or bookmarked.
- **Add to Cart does nothing.** A cart was out of scope.
- **Only the placement logic has automated tests.** Everything else was checked by hand in a browser.
- **It hasn't been tested with a screen reader**, although labels and announcements are in place.

With more time, I would put the category in the URL first, then add component and browser tests, and load the block configuration from a CMS.
