import type { GetStaticPaths, GetStaticProps } from 'next';
import BlogPostList from '@/components/BlogPostList/BlogPostList';
import { BlogPostListProps } from '@/components/BlogPostList/BlogPostList.props';
import PageHead from '@/components/PageHead/PageHead';
import { getListPage, getPosts } from '@/services/posts';
import { getPageCount } from '@/utils/pagination';

/** Pages 2, 3, ... of "All Blog Posts"; page 1 is the home page. Any other number is a 404. */
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  const paths = Array.from({ length: getPageCount(posts.length) - 1 }, (_, index) => ({ params: { page: String(index + 2) } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<BlogPostListProps, { page: string }> = async ({ params }) => ({
  props: await getListPage(Number(params?.page)),
});

/** Blog post listing with page 2, 3, ... of "All Blog Posts" (`/page/[page]/`). */
export default function ListPage(props: BlogPostListProps) {
  return (
    <>
      <PageHead title={`Page ${props.currentPage}`} />
      <BlogPostList {...props} />
    </>
  );
}
