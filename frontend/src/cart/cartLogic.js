// Чистая логика страницы корзины (без React).

// Строки корзины: товар из каталога + количество. Товары, которых нет в каталоге, пропускаются.
export function buildCartRows(goods, items) {
  return goods
    .filter((g) => items[g.id] > 0)
    .map((good) => ({ good, qty: items[good.id], sum: good.price * items[good.id] }));
}

// Выбранные строки: по умолчанию выбрано всё, `deselected` — id, с которых человек снял галочку
export function selectedRows(rows, deselected) {
  return rows.filter((r) => !deselected.has(r.good.id));
}

// Итог по строкам: сколько единиц товара и на какую сумму
export function totals(rows) {
  return rows.reduce((acc, r) => ({ count: acc.count + r.qty, sum: acc.sum + r.sum }), { count: 0, sum: 0 });
}

// Тело запроса POST /orders
export function buildOrderPayload(values, rows) {
  return {
    items: rows.map((r) => ({ goodId: r.good.id, qty: r.qty })),
    email: values.email.trim(),
    phone: values.phone.trim() || null,
    delivery: values.delivery,
    address: values.delivery === 'delivery' ? values.address.trim() : null,
    payment: values.payment,
    packaging: values.packaging,
  };
}
