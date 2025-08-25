import Head from 'next/head';
import Link from 'next/link';
import Card from '@components/Card';

export default function Home({ serverTime }) {
  return (
    <>
      <Head>
        <title>NextBlog | Home</title>
        <meta name="description" content="A demo blog with Next.js, Redux Toolkit and Redux-Saga using DummyJSON APIs." />
      </Head>
      <div className="space-y-4">
        <Card>
          <h1 className="text-2xl font-bold mb-2">Welcome to NextBlog</h1>
          <p>This assignment-ready starter shows:</p>
          <ul className="list-disc pl-6 text-sm text-gray-700">
            <li>Pages: Home, About, Contact, Blog List, Blog Detail, Dashboard (protected), Login</li>
            <li>Redux Toolkit store + Redux-Saga side effects</li>
            <li>SSR (this page shows server time) & SSG for blog details</li>
            <li>API routes proxying DummyJSON</li>
          </ul>
        </Card>
        <Card>
          <p className="text-sm text-gray-600">Server time (SSR): <b>{serverTime}</b></p>
          <Link className="btn btn-primary no-underline mt-2 inline-block" href="/blog">Go to Blog</Link>
        </Card>
      </div>
    </>
  );
}

export async function getServerSideProps() {
  return { props: { serverTime: new Date().toISOString() } };
}
