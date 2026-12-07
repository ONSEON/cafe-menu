import menus from '@/data/menu';


export async function GET(request) {
  const category = request.nextUrl.searchParams.get('category');

  const result = category
    ? menus.filter((menu) => menu.category === category)
    : menus;

  return Response.json(result);
}