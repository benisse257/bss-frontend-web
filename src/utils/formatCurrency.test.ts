import { describe, it, expect } from 'vitest'
import { formatCurrency } from './formatCurrency'

describe('formatCurrency', () => {
	it('formate un montant en BIF par défaut', () => {
		const result = formatCurrency(10000)

		expect(result).toBe(
			new Intl.NumberFormat('fr-BI', {
				style: 'currency',
				currency: 'BIF',
				maximumFractionDigits: 0,
			}).format(10000)
		)
	})

	it('accepte une autre devise', () => {
		const result = formatCurrency(10000, 'EUR')

		expect(result).toBe(
			new Intl.NumberFormat('fr-BI', {
				style: 'currency',
				currency: 'EUR',
				maximumFractionDigits: 0,
			}).format(10000)
		)
	})

	it('formate correctement un montant nul', () => {
		const result = formatCurrency(0)

		expect(result).toBe(
			new Intl.NumberFormat('fr-BI', {
				style: 'currency',
				currency: 'BIF',
				maximumFractionDigits: 0,
			}).format(0)
		)
	})
})
