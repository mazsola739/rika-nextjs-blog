import type { AppProps } from 'next/app';
import { Inter } from 'next/font/google';
import Layout from '@/components/Layout/Layout';
import '@/styles/global.scss';

/** Self-hosted by Next.js at build time: no request to Google and no layout shift. */
const inter = Inter({ subsets: ['latin'], display: 'swap' });

/** Every page inside the shared layout: header, main content and footer. */
export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-inter: ${inter.style.fontFamily};
        }
      `}</style>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}
