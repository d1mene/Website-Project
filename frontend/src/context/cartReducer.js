export const MAX_QTY = 99;

export const initialCartState = {owner: null, items: {}};

export function cartReducer(state, action) {
  const {items} = state;
  switch (action.type) {
    case 'load':
      return {owner: action.owner, items: action.items};
    case 'add':
      return {
        ...state,
        items: {
          ...items,
          [action.id]: Math.min((items[action.id] ?? 0) + 1, MAX_QTY),
        },
      };
    case 'setQty': {
      const qty = Math.floor(action.qty);
      if (!(qty > 0)) {
        return {...state, items: omit(items, [action.id])};
      }
      return {...state, items: {...items, [action.id]: Math.min(qty, MAX_QTY)}};
    }
    case 'remove':
      return {...state, items: omit(items, [action.id])};
    case 'removeMany':
      return {...state, items: omit(items, action.ids)};
    case 'clear':
      return {...state, items: {}};
    default:
      return state;
  }
}

function omit(items, ids) {
  const drop = new Set(ids.map(String));
  return Object.fromEntries(
    Object.entries(items).filter(([id]) => !drop.has(id)),
  );
}

export function cartCount(items) {
  return Object.values(items).reduce((sum, qty) => sum + qty, 0);
}

export const cartKey = (login) => `cart:${login}`;

export function readCart(login, storage = globalThis.localStorage) {
  try {
    const parsed = JSON.parse(storage.getItem(cartKey(login)));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    return Object.fromEntries(
      Object.entries(parsed).filter(
        ([id, qty]) => /^\d+$/.test(id) && Number.isInteger(qty) && qty > 0,
      ),
    );
  } catch {
    return {};
  }
}

export function writeCart(login, items, storage = globalThis.localStorage) {
  try {
    if (Object.keys(items).length === 0) {
      storage.removeItem(cartKey(login));
    } else {
      storage.setItem(cartKey(login), JSON.stringify(items));
    }
  } catch {
  }
}
