import Link from 'next/link';
import Card from '@components/Card';

export default function ItemList({ items = [] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {items.map((p) => (
        <Card key={p.id}>
          <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-3">{p.body}</p>
          <div className="mt-3">
            <Link className="btn btn-primary no-underline" href={`/blog/${p.id}`}>Read more</Link>
          </div>
        </Card>
      ))}
    </div>
  );
}
