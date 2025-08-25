import Head from 'next/head';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostsRequest } from '@slices/postsSlice';
import ItemList from '@components/ItemList';
import Loader from '@components/Loader';

export default function BlogList() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.posts);

  useEffect(() => {
    dispatch(fetchPostsRequest({ limit: 12 }));
  }, [dispatch]);

  return (
    <>
      <Head><title>Blog | NextBlog</title></Head>
      {loading && <Loader text="Loading posts..." />}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && <ItemList items={items} />}
    </>
  );
}
