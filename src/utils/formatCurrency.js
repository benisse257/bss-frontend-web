import { getActiveLocale } from './formatDate';

export const formatCurrency = (amount, currency = 'BIF') =>
  new Intl.NumberFormat(getActiveLocale(), { style: 'currency', currency, maximumFractionDigits: 0 }).format(Number(amount || 0));
