export const formatDate = (v:string|number|Date) => new Intl.DateTimeFormat('fr-BI').format(new Date(v))
