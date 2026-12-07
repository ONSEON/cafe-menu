import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h1>너 뭐야 임마</h1>
      <p>그딴거 없어. 이거나 드셔</p>
      <Link href="/" className="back">← 나가~~</Link>
    </main>
  );
}