export type Person = 'I' | 'You' | 'He' | 'She' | 'It' | 'We' | 'They';
export type SentenceType = 'affirmative' | 'negative' | 'question';
export type Verb = {base: string; past: string; participle: string; third: string; ing: string; spanish: string; variants?: string; note?: string; complement?: string};
type SourceCard = {english: string; spanish: string; forms?: string[]};
const clean = (value: string) => value.replace(/\s*\[[^\]]*\]/g, '').trim();
const first = (value: string) => clean(value).split(/\s*\/\s*/)[0];
const third = (base: string) => base === 'have' ? 'has' : base === 'be' ? 'is' : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ies' : /(?:s|sh|ch|x|z|o)$/.test(base) ? base + 'es' : base + 's';
// Curated doubling exceptions for the bounded vocabulary, not a universal spelling algorithm.
const doubled = new Set(['begin','bet','cut','dig','forget','get','hit','let','put','run','set','shut','sit','swim','win','stop','plan','prefer']);
const ing = (base: string) => /ie$/.test(base) ? base.slice(0,-2) + 'ying' : doubled.has(base) ? base + base.slice(-1) + 'ing' : /ic$/.test(base) ? base + 'king' : /e$/.test(base) && !/(?:ee|oe|ye)$/.test(base) && base !== 'be' && base !== 'singe' ? base.slice(0,-1) + 'ing' : base + 'ing';
const stateNotes: Record<string,string> = {
  be:'Las formas continuas de be suelen describir conducta temporal. Se usa careful como complemento.',
  have:'El continuo es natural con actividades como have lunch, no normalmente con posesión. Se usa lunch como complemento.',
  know:'Know suele evitar formas continuas cuando expresa conocimiento.',
  cost:'Cost en el sentido de tener un precio normalmente no se usa en continuo.',
  mean:'Mean normalmente evita el continuo en el sentido de significar.',
  understand:'Understand suele preferir formas simples en su sentido de estado mental.'
};
const complements: Record<string,string> = {be:'careful',have:'lunch',do:'the work',write:'reports',go:'home',take:'notes',eat:'lunch',see:'a friend',lay:'the book on the table',lie:'on the sofa',cost:'money',mean:'something',know:'the answer',understand:'the rule',put:'the book on the table'};
const regulars: Array<[string,string,string]> = [
  ['work','worked','trabajar'],['study','studied','estudiar'],['play','played','jugar'],
  ['watch','watched','mirar'],['fix','fixed','arreglar'],['stop','stopped','detener'],
  ['plan','planned','planificar'],['live','lived','vivir'],['try','tried','intentar'],
  ['prefer','preferred','preferir'],['test','tested','probar'],['review','reviewed','revisar'],
  ['execute','executed','ejecutar'],['travel','traveled','viajar'],['verify','verified','verificar'],
  ['open','opened','abrir'],['save','saved','guardar'],['panic','panicked','entrar en pánico']
];
export function buildVerbs(cards: SourceCard[]): Verb[] {
  const irregulars = cards.flatMap(card => {
    const forms = card.forms;
    if (!forms || forms.length !== 3) return [];
    const base = first(forms[0]);
    if (!base) return [];
    const alternatives = forms.map(clean);
    return [{base,past:first(forms[1]),participle:first(forms[2]),third:third(base),ing:ing(base),spanish:card.spanish,
      variants:base !== 'be' && alternatives.some(value => value.includes('/')) ? alternatives.join(' · ') : undefined,
      note:stateNotes[base],complement:complements[base]}];
  });
  return [...irregulars, ...regulars.map(([base,past,spanish]) => ({base,past,participle:past,third:third(base),ing:ing(base),spanish,
    variants:base === 'travel' ? 'traveled / travelled · traveling / travelling' : undefined, note:stateNotes[base],complement:complements[base]}))].sort((a,b)=>a.base.localeCompare(b.base,'en'));
}
export const groups = ['Present','Past','Future'] as const;
export const aspects = ['Simple','Continuous','Perfect','Perfect Continuous'] as const;
export function conjugate(verb: Verb, person: Person, type: SentenceType): string[] {
  const thirdPerson = person === 'He' || person === 'She' || person === 'It';
  const presentBe = person === 'I' ? 'am' : thirdPerson ? 'is' : 'are';
  const pastBe = person === 'I' || thirdPerson ? 'was' : 'were';
  const have = thirdPerson ? 'has' : 'have';
  const be = verb.base === 'be';
  const chains = [
    {aux:be ? presentBe : thirdPerson ? 'does' : 'do',rest:be ? '' : verb.base,affirmative:be ? presentBe : thirdPerson ? verb.third : verb.base},
    {aux:presentBe,rest:verb.ing},
    {aux:have,rest:verb.participle},
    {aux:have,rest:'been '+verb.ing},
    {aux:be ? pastBe : 'did',rest:be ? '' : verb.base,affirmative:be ? pastBe : verb.past},
    {aux:pastBe,rest:verb.ing},
    {aux:'had',rest:verb.participle},
    {aux:'had',rest:'been '+verb.ing},
    {aux:'will',rest:verb.base},
    {aux:'will',rest:'be '+verb.ing},
    {aux:'will',rest:'have '+verb.participle},
    {aux:'will',rest:'have been '+verb.ing}
  ];
  const subject = person === 'I' ? 'I' : person.toLowerCase();
  return chains.map(chain => {
    const tail = [chain.rest,verb.complement].filter(Boolean).join(' ');
    let words: string[];
    if(type === 'question') words = [chain.aux,subject,tail];
    else if(type === 'negative') words = [subject,chain.aux,'not',tail];
    else words = [subject,chain.affirmative ?? [chain.aux,chain.rest].filter(Boolean).join(' '),verb.complement ?? ''];
    const sentence=words.filter(Boolean).join(' ');
    return sentence.charAt(0).toUpperCase()+sentence.slice(1)+(type==='question'?'?':'.');
  });
}
