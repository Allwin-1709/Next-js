import Head from 'next/head';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import Card from '@components/Card';
import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const { user } = useSelector((s) => s.auth);
  const router = useRouter();

  useEffect(() => {
    if (!user) router.replace('/login?next=/dashboard');
  }, [user, router]);

  if (!user) return <p>Redirecting...</p>;

  return (
    <>
      <Head><title>Dashboard | NextBlog</title></Head>
      <div className="grid grid-cols-1 md:grid-cols-[16rem,1fr] gap-4">
        <aside className="sidebar">
          <ul className="space-y-2">
            <li><Link className="navlink no-underline" href="/dashboard">Overview</Link></li>
            <li><Link className="navlink no-underline" href="/blog">Posts</Link></li>
          </ul>
        </aside>
        <section className="card">
          <h1 className="text-xl font-bold mb-2">Welcome, {user.firstName}</h1>
          <p className="text-sm text-gray-600">This is a protected page. You logged in with DummyJSON auth.</p>
          <div className="mt-4 grid sm:grid-cols-3 gap-3">
            <Card>
              <p className="text-sm">User ID</p>
              <p className="font-semibold">{user.id}</p>
            </Card>
            <Card>
              <p className="text-sm">Email</p>
              <p className="font-semibold">{user.email}</p>
            </Card>
            <Card>
              <p className="text-sm">Token (short)</p>
              <p className="font-mono text-xs break-all">{(user.token || '').slice(0, 24)}...</p>
            </Card>
          </div>
        </section>
      </div>
    </>
  );
}
