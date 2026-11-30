'use client';

import dynamic from 'next/dynamic';

const MenuBoard = dynamic(() => import('@/component/MenuBoard'), {
  ssr: false,
  loading: () => <p className="empty">메뉴판을 불러오는 중...</p>,
});

export default function MenuBoardNoSSR({ menus }) {
  return <MenuBoard menus={menus} />;
}