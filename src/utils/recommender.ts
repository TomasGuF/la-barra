import { MENU_ITEMS, type MenuItem } from '../data/menu';

export type PeopleOption = '1' | '2' | '3-4' | '5+';
export type PlanOption = 'picar' | 'cenar' | 'previa';
export type PreferenceOption = 'all' | 'share' | 'vegetarian';

export interface RecommenderAnswers {
  people: PeopleOption;
  plan: PlanOption;
  preference: PreferenceOption;
}

export interface RecommendedEntry {
  item: MenuItem;
  quantity: number;
  role: string;
}

export interface RecommendationResult {
  signature: string;
  headline: string;
  entries: RecommendedEntry[];
  total: number;
}

function getTargetServings(people: PeopleOption, plan: PlanOption): number {
  const baseMap: Record<PeopleOption, number> = {
    '1': 1,
    '2': 2,
    '3-4': 3.5,
    '5+': 5.5,
  };
  const multiplierMap: Record<PlanOption, number> = {
    picar: 0.8,
    cenar: 1.15,
    previa: 1.35,
  };
  return Math.max(1, Math.round(baseMap[people] * multiplierMap[plan]));
}

function filterByPreference(items: MenuItem[], preference: PreferenceOption): MenuItem[] {
  if (preference === 'vegetarian') {
    return items.filter((item) => item.isVegetarian);
  }
  if (preference === 'share') {
    const shareFood = items.filter((item) => item.isShareable || item.servings === 0);
    return shareFood.length > 0 ? shareFood : items;
  }
  return items;
}

function pickVariant<T>(arr: T[], variantIndex: number): T | undefined {
  if (arr.length === 0) return undefined;
  return arr[variantIndex % arr.length];
}

export function generateRecommendation(
  answers: RecommenderAnswers,
  previousSignatures: string[] = []
): RecommendationResult {
  const eligible = filterByPreference(MENU_ITEMS, answers.preference);
  const shareables = eligible.filter(
    (i) => i.category === 'tablas' || i.category === 'chorrillanas'
  );
  const mains = eligible.filter((i) => i.category === 'cocina');
  const cocktails = eligible.filter(
    (i) =>
      i.category === 'mojitos' ||
      i.category === 'spritz' ||
      i.category === 'destilados' ||
      i.category === 'cervezas'
  );

  const targetServings = getTargetServings(answers.people, answers.plan);
  let bestResult: RecommendationResult | null = null;

  for (let attempt = 0; attempt < 12; attempt++) {
    const map = new Map<string, RecommendedEntry>();
    let currentServings = 0;

    const addItem = (item: MenuItem | undefined, role: string, qty = 1) => {
      if (!item) return;
      const existing = map.get(item.id);
      if (existing) {
        existing.quantity += qty;
      } else {
        map.set(item.id, { item, quantity: qty, role });
      }
      currentServings += item.servings * qty;
    };

    if ((answers.plan !== 'cenar' || answers.people !== '1') && shareables.length > 0) {
      const share = pickVariant(shareables, attempt);
      addItem(share, 'Al centro de la mesa', answers.people === '5+' ? 2 : 1);
    }

    const foodPool =
      answers.plan === 'picar'
        ? [...shareables, ...mains]
        : attempt % 2 === 0
          ? [...mains, ...shareables]
          : [...shareables, ...mains];

    let step = 0;
    while (currentServings < targetServings && foodPool.length > 0 && step < 6) {
      const candidate = foodPool[(attempt + step) % foodPool.length];
      const roleLabel =
        candidate.category === 'cocina' ? 'Cocina de la casa' : 'Para compartir';
      addItem(candidate, roleLabel, 1);
      step++;
    }

    if (map.size === 0 && foodPool.length > 0) {
      addItem(foodPool[0], 'Clásico de La Barra', 1);
    }

    if (cocktails.length > 0) {
      const drink = pickVariant(cocktails, attempt + 1);
      const drinkQty = answers.people === '1' ? 1 : answers.people === '2' ? 2 : 3;
      addItem(drink, 'Sugerencia de barra', drinkQty);
    }

    const entries = Array.from(map.values());
    const signature = entries
      .map((e) => `${e.item.id}:${e.quantity}`)
      .sort()
      .join('|');
    const total = entries.reduce((acc, e) => acc + e.item.price * e.quantity, 0);

    const peopleText: Record<PeopleOption, string> = {
      '1': '1 persona',
      '2': '2 personas',
      '3-4': '3 a 4 personas',
      '5+': '5 o más personas',
    };
    const prefText: Record<PreferenceOption, string> = {
      all: 'selección mixta',
      share: 'ideal para compartir',
      vegetarian: '100% vegetariano',
    };

    const result: RecommendationResult = {
      signature,
      headline: `Mesa para ${peopleText[answers.people]} · ${prefText[answers.preference]}`,
      entries,
      total,
    };

    bestResult = result;
    if (!previousSignatures.includes(signature)) {
      return result;
    }
  }

  return bestResult!;
}
