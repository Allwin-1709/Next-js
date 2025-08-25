import Head from 'next/head';
import Link from 'next/link';
import Card from '@components/Card';

export default function BlogDetail({ post }) {
  if (!post) return <p>Not found</p>;
  return (
    <>
      <Head>
        <title>{post.title} | NextBlog</title>
        <meta name="description" content={post.body?.slice(0, 140)} />
      </Head>
      <Card>
        <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
        <p className="mb-4">{post.body}</p>
        <Link className="btn btn-outline no-underline" href="/blog">← Back to list</Link>
      </Card>
    </>
  );
}

export async function getStaticPaths() {
  const res = await fetch('https://dummyjson.com/posts?limit=10');
  const data = await res.json();
  const paths = (data.posts || []).map((p) => ({ params: { id: String(p.id) } }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
  const res = await fetch(`https://dummyjson.com/posts/${params.id}`);
  if (!res.ok) return { notFound: true, revalidate: 60 };
  const post = await res.json();
  return { props: { post }, revalidate: 60 };
}
