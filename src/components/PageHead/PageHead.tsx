import Head from 'next/head';

const DEFAULT_DESCRIPTION = 'A simple, responsive blog built with Next.js, React and SCSS.';

type PageHeadProps = {
  /** Title of the page; the tab shows e.g. "About | Rika's Blog", or just "Rika's Blog" without it. */
  title?: string;
  /** Description of the page for search engines and link previews. */
  description?: string;
};

/** The title and description of a page in the `<head>`. */
const PageHead = ({ title, description = DEFAULT_DESCRIPTION }: PageHeadProps) => {
  return (
    <Head>
      <title>{title ? `${title} | Rika's Blog` : "Rika's Blog"}</title>
      <meta name="description" content={description} />
    </Head>
  );
};

export default PageHead;
