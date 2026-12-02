# Rika's Blog

A hundred posts in perfect Latin, and I can't read a single one.

The home assignment of a junior front-end job application in 2023: a simple, responsive blog built
with **Next.js** and **SCSS** from a Figma design. It lists blog posts from a mock API with images,
dates, view counts, reading times and tags, pages through them, and opens each post on its own page.

**Live:** https://mazsola739.github.io/rika-nextjs-blog/

**Design:** a free [blog UI kit](https://www.figma.com/community/file/1235152009438565697) from the
Figma Community

## The task

Build a blog post listing page from a Figma design with Next.js and SCSS, with data from a mock
API.

- **Code structure and readability:** clean, maintainable code that follows best practices.
- **Mobile responsiveness:** a grid-based layout in SCSS that adapts to the screen size.
- **Accessibility:** semantic HTML, alt text for the images and controls that work with the
  keyboard.
- **Bonus:** a dark mode toggle and a reading time calculated from the text.

## What I built

| Part             | How                                                                                                                                                              |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Listing          | "Recent Blog Posts" with the four newest posts, then "All Blog Posts", six on a page with [react-paginate](https://github.com/AdeleD/react-paginate)             |
| Post pages       | "Read more" opens the post at `/posts/[id]/`                                                                                                                     |
| Data             | The posts of [JSONPlaceholder](https://jsonplaceholder.typicode.com), the cover images of [Lorem Picsum](https://picsum.photos)                                  |
| Simulated values | The API has only titles and texts, so the date, the view count and the tags come from a random generator seeded by the post id: the same on every build          |
| Reading time     | From the word count, at 200 words a minute                                                                                                                       |
| Dark mode        | The blog opens dark; the switch keeps the light theme for the rest of the visit, and an inline script applies it before the first paint                          |
| Responsive       | Mobile first SCSS modules with shared variables and mixins; on small screens the navigation is a slide-in menu                                                   |
| Accessibility    | Semantic HTML, alt texts, labelled icon buttons, a visible focus ring, the current page marked in the navigation, and no animations for people who turn them off |

The site is a static export: Next.js renders every page to HTML at build time (`getStaticProps`,
`getStaticPaths`), and GitHub Pages hosts the files. Every page of the listing has its own URL
(`/page/2/`, `/page/3/`, …), so it works without JavaScript too.

The footer is the footer of my other project pages: the years and the stack, a joke line, and
Portfolio · GitHub · **Contact me** (a small form; the message reaches me through
[Web3Forms](https://web3forms.com)). Every link to another site opens in a new tab.

## Built with

[Next.js 15](https://nextjs.org) with the Pages Router · [React 19](https://react.dev) ·
TypeScript · [Sass](https://sass-lang.com) (SCSS modules) · react-paginate · ESLint + Prettier ·
Yarn

These are the tools of the assignment, on their latest safe versions.

## Run it

You need [Node.js](https://nodejs.org) 20.9 or newer and [Yarn](https://classic.yarnpkg.com) 1.

```bash
yarn install
yarn dev
```

The dev server runs on [http://localhost:1111](http://localhost:1111) and opens it in the browser
(set `NO_OPEN=1` to skip that).

| Script           | What it does                                   |
| ---------------- | ---------------------------------------------- |
| `yarn dev`       | the dev server on port 1111                    |
| `yarn build`     | type check + the static site in `out/`         |
| `yarn start`     | serves `out/` on port 1111 (run `build` first) |
| `yarn lint`      | ESLint, with the Prettier formatting rules     |
| `yarn typecheck` | TypeScript check only                          |
| `yarn format`    | formats the code with Prettier                 |

## Project structure

```
src/
├── pages/        the pages: the listing (index, page/[page]), posts/[id], about, projects,
│                 newsletter, 404, and _app / _document around them
├── components/   one folder per component: the component, its props and its SCSS module
├── constants/    API and site URLs, navigation links, tags, theme
├── hooks/        useTheme: the light / dark theme
├── services/     posts.ts: the posts of the mock API, fetched at build time
├── styles/       global styles, SCSS variables and mixins, the styles of the pages
├── types/        the BlogPostType of the UI
└── utils/        formatting, the seeded random generator, pagination, the image loader
```

Every push to `main` is linted, type checked, built and published to GitHub Pages by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). On GitHub Pages the site lives
under `/rika-nextjs-blog/`; the workflow passes this base path to the build in
`NEXT_PUBLIC_BASE_PATH`.

## Limitations

- The posts are placeholder text of the mock API, and the dates, view counts and tags are
  simulated.
- The live site shows the posts as they were at the last deployment.
- The About and Newsletter pages are placeholders from the design.

## License

The code is under the [MIT License](LICENSE).
