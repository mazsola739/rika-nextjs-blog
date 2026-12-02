import { Head, Html, Main, NextScript } from 'next/document';
import { BASE_PATH } from '@/constants/site';
import { DEFAULT_THEME, themeScript } from '@/constants/theme';

/**
 * The HTML around every page. The page starts in the dark theme; the inline
 * script switches to the theme picked during this visit before the first paint.
 */
export default function Document() {
  return (
    <Html lang="en" data-theme={DEFAULT_THEME}>
      <Head>
        <meta name="color-scheme" content="dark light" />
        <link rel="icon" href={`${BASE_PATH}/favicon.ico`} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
