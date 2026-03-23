export const SearchTerms = {
valid: {
  financial: 'empréstimo',
  card: 'cartão de crédito',
  openFinance: 'Open Finance',
  savings: 'poupança',
},
invalid: {
  nonsense: 'xyzabcnotfound12345',
  gibberish: 'qqqzzzwwwlllppp9999',
},
} as const;

export const ExpectedMessages = {
noResults: [
  'nenhum resultado',
  'nothing found',
  'no results',
  'nada foi encontrado',
  'não encontramos',
],
} as const;