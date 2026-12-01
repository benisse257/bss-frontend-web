export const formatCurrency = (amount:number, currency='BIF') => new Intl.NumberFormat('fr-BI',{style:'currency',currency,maximumFractionDigits:0}).format(amount)
