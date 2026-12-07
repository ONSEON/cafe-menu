'use client';

export default function Error({ error, retry }) {
  return (
    <main>
      <h1>⚠️ 이게 뭐야 이게 임마</h1>
      <p className="desc">{error.message}</p>
      <button className="order-btn" onClick={() => retry()}>뽈롱</button>
    </main>
  );
}