import Head from 'next/head';
import Card from '@components/Card';

export default function About() {
  return (
    <>
      <Head><title>About | NextBlog</title></Head>
      <Card>
        <h1 className="text-xl font-bold mb-2">About</h1>
        <p>A simple blog to demonstrate Next.js + Redux Toolkit + Saga patterns.</p>
      </Card>
    </>
  );
}
