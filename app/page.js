import MenuCard from "@/component/MenuCard";
import menu from "@/data/menu";
import Section from "@/component/section";
import StampCard from '@/component/StampCard'
import MenuBoardNoSSR from '@/component/MenuBoardNoSSR';
import MenuBoard from "@/component/MenuBoard";
import { getMenus } from '@/lib/menus';

const categoies = [
  { key: 'all', label: '전체' },
  { key: 'coffee', label: '☕ 커피' },
  { key: 'drink', label: '🧃 음료' },
  { key: 'dessert', label: '🍰 디저트' },
]

export default async function Home() {
  const menus = await getMenus(); 
  const available = menu.filter((menu)=> !menu.soldOut);
  const newMenu = menu.filter((menu)=> menu.isNew);
  
  return (
    <main>
      <h1>이거나 드셔</h1>
      <p>전체 메뉴 : {menu.length}개 | 메뉴 가능 : {available.length}개</p>
      <StampCard />
      <MenuBoardNoSSR menus={menu}></MenuBoardNoSSR>
      {newMenu.length > 0 && (
        <p className="notice">
          인기 메뉴 : {newMenu.map((menu)=> menu.name).join(', ')}
        </p>
      )}

      {categoies.map((cat) =>{
        const items = menu.filter((menu) => menu.category === cat.key);
        return(
          <Section key={cat.key} title={`${cat.label} (${items.length})`}>
            {items.length === 0 ? (
              <p className="empty">그런거 없으셔.</p>) : 
              (items.map((menu)=> <MenuCard key={menu.id}{...menu}/>))}
          </Section>
        );
      })}
   </main>
  );
}
