import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '@slices/authSlice';

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();

  return (
    <nav className="w-full bg-white shadow sticky top-0 z-20">
      <div className="container h-[var(--navbar-h)] flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <Link className="font-bold text-lg no-underline" href="/">NextBlog</Link>
          <span className="text-xs text-gray-500 hidden sm:block">Redux Toolkit + Saga</span>
        </div>
        <div className="flex gap-1">
          <Link className="navlink" href="/">Home</Link>
          <Link className="navlink" href="/about">About</Link>
          <Link className="navlink" href="/contact">Contact</Link>
          <Link className="navlink" href="/blog">Blog</Link>
          <Link className="navlink" href="/dashboard">Dashboard</Link>
          {!user ? (
            <Link className="btn btn-primary no-underline" href="/login">Login</Link>
          ) : (
            <button className="btn btn-outline" onClick={() => dispatch(logout())}>Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
}
