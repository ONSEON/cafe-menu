import CartItem from '@/component/CartItem';

export default function Cart({ cart, onChangeQty, onRemove, onClear }) {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <aside className="cart">
      <h2>🛒 장바구니 ({totalQty})</h2>

      {cart.length === 0 ? (
        <p className="empty">담은 메뉴가 없습니다.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onChangeQty={onChangeQty}
                onRemove={onRemove}
              />
            ))}
          </ul>
          <p className="cart-total">
            합계 <b>{totalPrice.toLocaleString()}원</b>
            <button className="clear" onClick={onClear}>전체 비우기</button>
          </p>
        </>
      )}
    </aside>
  );
}