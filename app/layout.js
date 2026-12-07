import './globals.css';
import Header from '@/component/header';

export const metadata = {
  title: {
    default: '루나 카페 메뉴판',
    template: '%s | 루나 카페',      
  },
  description: '직접 로스팅한 원두로 내리는 동네 카페, 루나 카페의 메뉴판입니다.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}