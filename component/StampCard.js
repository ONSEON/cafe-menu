'use client';

import { useState } from 'react';

const GOAL = 10;

export default function StampCard() {
    const [stamps, setStamps] = useState([]);
    const isFull = stamps.length >= GOAL; // > 를 >= 로 수정

    function addStamp() {
        if (isFull) return;
        setStamps([...stamps, '💩']);
    }

    function removeLast() {
        setStamps(stamps.slice(0, -1));
    }

    function reset() {
        setStamps([]);
    }

    return (
        <section className='stamp-card'>
            <h2>무료 쿠폰 ({stamps.length}/{GOAL})</h2>

            <div className='stamps'>
                {stamps.map((stamp, index) => (
                    <span key={index}>{stamp}</span>
                ))}
            </div>

            {stamps.length === 0 && <p className='empty'>아직 도장이 없읍니다❗❗❗</p>}
            {isFull && <p className='notice'>무료 음료 쿠폰이 완성되었읍니다❗❗❗</p>}

            <button onClick={addStamp} disabled={isFull}>도장 찍기</button>
            <button onClick={removeLast} disabled={stamps.length === 0}>하나 취소</button>
            <button onClick={reset}>초기화</button>
        </section>
    );
}