import Head from 'next/head';
import Card from '@components/Card';

export default function Contact() {
  return (
    <>
      <Head><title>Contact | NextBlog</title></Head>
      <Card>
        <h1 className="text-xl font-bold mb-2">Contact</h1>
        <p>For inquiries, open an issue on the repository once you push this code.</p>
      </Card>
    </>
  );
}
