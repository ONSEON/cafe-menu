import OrderButton from '@/component/OrderButton';
import LikeButton from '@/component/LikeButton';

export default function MenuCard({ emoji='🔞',name,price,desc,
    isNew = false,
    soldOut = false,
    onAdd,
}) {    
    return(
        <div className={soldOut ? 'card soldout' : 'card'}>
            <h3>{emoji}{name}
                {isNew && <span className="badge">NEW</span>}
            </h3>
            {soldOut ? (
                <p className="soldOutLabel">품절</p>
            ) : (
                <p className="price">{price.toLocaleString()}원</p>
            )}
            <p className="desc">{desc}</p>
            <p className="card-action">
                <OrderButton  soldOut={soldOut} onOrder={onAdd}></OrderButton>
                <LikeButton />
            </p>
        </div>
    )
}