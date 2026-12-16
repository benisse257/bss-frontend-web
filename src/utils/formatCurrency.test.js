import { describe, it, expect, beforeEach } from 'vitest';
import { formatCurrency } from './formatCurrency';
import i18n from '@/i18n/i18n';

describe('formatCurrency', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('fr');
  });

  it('formate un montant en BIF par défaut', () => {
    const result = formatCurrency(10000);
    expect(result).toBe(new Intl.NumberFormat('fr-BI', {
      style: 'currency',
      currency: 'BIF',
      maximumFractionDigits: 0,
    }).format(10000));
  });

  it('accepte une autre devise', () => {
    const result = formatCurrency(10000, 'EUR');
    expect(result).toBe(new Intl.NumberFormat('fr-BI', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(10000));
  });

  it('formate correctement un montant nul', () => {
    const result = formatCurrency(0);
    expect(result).toBe(new Intl.NumberFormat('fr-BI', {
      style: 'currency',
      currency: 'BIF',
      maximumFractionDigits: 0,
    }).format(0));
  });
});
