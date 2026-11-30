export default function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <li className="cart-item">
      <span className="cart-name">{item.name}</span>
      <span className="qty">
        <button onClick={() => onChangeQty(item.id, -1)}>−</button>
        <b>{item.qty}</b>
        <button onClick={() => onChangeQty(item.id, 1)}>+</button>
      </span>
      <span className="cart-price">
        {(item.price * item.qty).toLocaleString()}원
      </span>
      <button className="remove" onClick={() => onRemove(item.id)}>삭제</button>
    </li>
  );
}