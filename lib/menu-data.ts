export type Category = 'pizza' | 'pasta' | 'appetizer' | 'drinks';

export interface MenuItem {
  id: string;
  name: string;
  nameKo: string;
  description: string;
  price: number;
  category: Category;
  featured?: boolean;
}

export const CATEGORIES: { id: Category; label: string; labelKo: string }[] = [
  { id: 'pizza', label: 'Pizza', labelKo: '피자' },
  { id: 'pasta', label: 'Pasta', labelKo: '파스타' },
  { id: 'appetizer', label: 'Antipasti', labelKo: '전채' },
  { id: 'drinks', label: 'Drinks', labelKo: '음료' },
];

export const MENU_ITEMS: MenuItem[] = [
  /* Pizza */
  {
    id: 'p1', category: 'pizza', featured: true,
    name: 'Margherita', nameKo: '마르게리타',
    description: '산 마르자노 토마토, 모짜렐라, 바질',
    price: 19000,
  },
  {
    id: 'p2', category: 'pizza',
    name: 'Diavola', nameKo: '디아볼라',
    description: '토마토, 살라미, 페페론치노, 올리브',
    price: 22000,
  },
  {
    id: 'p3', category: 'pizza',
    name: 'Tartufo', nameKo: '타르투포',
    description: '화이트 소스, 트러플 오일, 모짜렐라, 루꼴라',
    price: 26000,
  },
  {
    id: 'p4', category: 'pizza',
    name: 'Prosciutto e Rucola', nameKo: '프로슈토 루꼴라',
    description: '토마토, 생햄, 루꼴라, 파마산',
    price: 24000,
  },
  /* Pasta */
  {
    id: 'pa1', category: 'pasta', featured: true,
    name: 'Cacio e Pepe', nameKo: '까쵸 에 페페',
    description: '페코리노, 파마산, 통후추 — 로마의 클래식',
    price: 18000,
  },
  {
    id: 'pa2', category: 'pasta',
    name: 'Amatriciana', nameKo: '아마트리치아나',
    description: '관찰레, 토마토, 페코리노',
    price: 19000,
  },
  {
    id: 'pa3', category: 'pasta',
    name: 'Vongole', nameKo: '봉골레',
    description: '국산 바지락, 화이트와인, 마늘, 엑스트라 버진',
    price: 22000,
  },
  /* Appetizer */
  {
    id: 'a1', category: 'appetizer',
    name: 'Bruschetta', nameKo: '브루스케타',
    description: '구운 치아바타, 토마토 살사, 바질 오일',
    price: 9000,
  },
  {
    id: 'a2', category: 'appetizer', featured: true,
    name: 'Burrata', nameKo: '부라타',
    description: '신선 부라타, 방울토마토, 엑스트라 버진, 플뢰르 드 셀',
    price: 16000,
  },
  {
    id: 'a3', category: 'appetizer',
    name: 'Antipasto Misto', nameKo: '안티파스토 미스토',
    description: '살루미, 피클 채소, 올리브, 치즈 모둠',
    price: 22000,
  },
  /* Drinks */
  {
    id: 'd1', category: 'drinks',
    name: 'Aperol Spritz', nameKo: '아페롤 스프리츠',
    description: '아페롤, 프로세코, 소다',
    price: 13000,
  },
  {
    id: 'd2', category: 'drinks', featured: true,
    name: 'Limonata', nameKo: '리모나타',
    description: '직접 짠 레몬, 탄산수, 꿀',
    price: 8000,
  },
  {
    id: 'd3', category: 'drinks',
    name: 'Caffè', nameKo: '카페',
    description: '에스프레소 / 아메리카노 / 라떼',
    price: 6000,
  },
];
