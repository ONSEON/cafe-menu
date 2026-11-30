'use client';

import { useState, useEffect } from 'react';
import MenuCard from '@/component/MenuCard';
import Cart from '@/component/Cart';

const categories = [
  { key: 'all', label: '전체' },
  { key: 'coffee', label: '☕ 커피' },
  { key: 'drink', label: '🧃 음료' },
  { key: 'dessert', label: '🍰 디저트' },
];

const STORAGE_KEY = 'luna-cart';

export default function MenuBoard({ menus }) {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('all');

  // ① 초기값 함수: 처음 한 번만 실행 → 저장된 장바구니 불러오기
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  // ② cart가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  // ③ 담은 개수가 바뀔 때마다 브라우저 탭 제목 변경
  useEffect(() => {
    document.title = totalQty > 0 ? `(${totalQty}) 루나 카페` : '루나 카페 메뉴판';
  }, [totalQty]);

  const filtered = menus
    .filter((menu) => category === 'all' || menu.category === category)
    .filter((menu) => menu.name.includes(keyword.trim()));

  function addToCart(menu) {
    const found = cart.find((item) => item.id === menu.id);

    if (found) {
      changeQty(menu.id, 1);
    } else {
      setCart([...cart, { id: menu.id, name: menu.name, price: menu.price, qty: 1 }]);
    }
  }

  function changeQty(id, diff) {
    setCart(
      cart
        .map((item) => (item.id === id ? { ...item, qty: item.qty + diff } : item))
        .filter((item) => item.qty > 0)
    );
  }

  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <section>
      <Cart
        cart={cart}
        onChangeQty={changeQty}
        onRemove={removeItem}
        onClear={clearCart}
      />

      <input
        className="search"
        type="text"
        placeholder="메뉴 이름을 입력하세요"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={category === cat.key ? 'tab active' : 'tab'}
            onClick={() => setCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <p>검색 결과 {filtered.length}개</p>

      {filtered.length === 0 ? (
        <p className="empty">조건에 맞는 메뉴가 없습니다.</p>
      ) : (
        <div className="menu-grid">
          {filtered.map((menu) => (
            <MenuCard key={menu.id} {...menu} onAdd={() => addToCart(menu)} />
          ))}
        </div>
      )}
    </section>
  );
}