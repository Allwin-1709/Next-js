import Head from 'next/head';
import { useDispatch, useSelector } from 'react-redux';
import { loginRequest } from '@slices/authSlice';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Card from '@components/Card';

export default function Login() {
  const [username, setUsername] = useState('kminchelle'); // valid DummyJSON user
  const [password, setPassword] = useState('0lelplR');    // valid DummyJSON pass
  const { user, loading, error } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if (user) router.push('/dashboard');
  }, [user, router]);

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(loginRequest({ username, password }));
  };

  return (
    <>
      <Head><title>Login | NextBlog</title></Head>
      <Card className="max-w-md mx-auto">
        <h1 className="text-xl font-bold mb-4">Login</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="label">Username</label>
            <input className="input" value={username} onChange={(e)=>setUsername(e.target.value)} />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" className="input" value={password} onChange={(e)=>setPassword(e.target.value)} />
          </div>
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <p className="text-xs text-gray-500">Dummy credentials are prefilled.</p>
        </form>
      </Card>
    </>
  );
}
