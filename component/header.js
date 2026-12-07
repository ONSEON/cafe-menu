import Link from 'next/link';

export default function Header(){
    return(
        <header className='site-header'>
            <Link href="/" className='logo'>☢️커피 마시지마</Link>
            <nav>
                <Link href="/">메뉴</Link>
                <Link href="/about">소개</Link>
            </nav>
        </header>
    );
}