import menus from '@/data/menu';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getMenus() {
  'use cache';               
  await delay(1500);
  return menus;
}

export async function getMenu(id) {
  'use cache';
  await delay(1000);
  return menus.find((menu) => menu.id === Number(id));
}