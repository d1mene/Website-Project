export const REQUIRED = 'Заполните обязательное поле';
export const BAD_EMAIL = 'Введите корректный e-mail';
export const BAD_PHONE = 'Введите корректный номер телефона';
export const NO_PAYMENT = 'Выберите способ оплаты';

// Те же правила, что и на бэкенде: e-mail вида a@b.c, в телефоне не меньше 10 цифр
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export const EMPTY_ORDER = { phone: '', email: '', delivery: 'pickup', address: '', payment: '', packaging: true };

/**
 * Обязательные поля: e-mail, способ оплаты, адрес (только при доставке).
 * Телефон необязателен, но если введён, должен быть корректным.
 * Возвращает объект с ошибками по полям; пустой объект = форма валидна.
 */
export function validateOrder(values) {
  const errors = {};
  const email = values.email.trim();
  if (!email) errors.email = REQUIRED;
  else if (!EMAIL_RE.test(email)) errors.email = BAD_EMAIL;

  const phone = values.phone.trim();
  if (phone && phone.replace(/\D/g, '').length < 10) errors.phone = BAD_PHONE;

  if (values.delivery === 'delivery' && !values.address.trim()) errors.address = REQUIRED;
  if (!values.payment) errors.payment = NO_PAYMENT;
  return errors;
}
