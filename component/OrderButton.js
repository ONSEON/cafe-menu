'use client';

export default function OrderButton({ onOrder, soldOut = false}){

    return(
        <button className="order-btn" onClick={onOrder} disabled={soldOut}>
            {soldOut ? '품절' : '담기'}
        </button>
    );
}