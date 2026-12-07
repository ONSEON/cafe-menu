import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import menus from '@/data/menu';
import { getMenu } from '@/lib/menus';

export function generateStaticParams() {
  return menus.map((menu) => ({ id: String(menu.id) }));
}

// 메뉴마다 다른 탭 제목
export async function generateMetadata({ params }) {
  const { id } = await params;
  const menu = await getMenu(id);
  return { title: menu ? menu.name : '없는 메뉴' };
}

export default function MenuDetailPage({ params }) {
  return (
    <main>
      <Link href="/" className="back">← 메뉴판으로</Link>


      <Suspense fallback={<p className="loading">☕ 불러오는 중...</p>}>
        <MenuDetail params={params} />
      </Suspense>
    </main>
  );
}

async function MenuDetail({ params }) {
  const { id } = await params;                     
  const menu = await getMenu(id);

  if (!menu) notFound();                           

  return (
    <article className="detail">
      <div className="detail-emoji">{menu.emoji}</div>
      <h1>
        {menu.name}
        {menu.isNew && <span className="badge">NEW</span>}
      </h1>
      <p className="desc">{menu.desc}</p>
      {menu.soldOut ? (
        <p className="soldout-label">품절</p>
      ) : (
        <p className="price">{menu.price.toLocaleString()}원</p>
      )}
    </article>
  );
}