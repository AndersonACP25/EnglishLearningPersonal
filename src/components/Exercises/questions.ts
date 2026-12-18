export type Question = {
  id: string;
  category: string;
  type: 'choice' | 'fill' | 'translation';
  prompt: string;
  answers: string[];
  options?: string[];
  explanation: string;
  lesson: string;
};

const q = (id: string, category: string, type: Question['type'], prompt: string, answers: string[], explanation: string, lesson: string, options?: string[]): Question =>
  ({id, category, type, prompt, answers, explanation, lesson, options});

const basics = '/fundamentals/08-to-be';
const present = '/present-communication/23-presente-simple';
const past = '/verb-tenses/31-pasado';
const future = '/verb-tenses/32-futuro';
const vocab = '/vocabulary/46-100-palabras';
const integrated = '/professional-english/49-practica-integrada';
export const questions: Question[] = [
  q('g01','Gramática','choice','She ___ a student.',['is'],'Con she se utiliza is.',basics,['am','is','are']),
  q('g02','Gramática','fill','They ___ ready. (to be)',['are'],'They concuerda con are.',basics),
  q('g03','Gramática','choice','He ___ English every day.',['studies'],'En tercera persona, study cambia a studies.',present,['study','studies','studying']),
  q('g04','Gramática','fill','___ you work here? (do)',['do'],'Do inicia preguntas con you en presente simple.',present),
  q('g05','Gramática','choice','She ___ like coffee.',['does not','doesn\'t'],'Does lleva la marca de tercera persona; like conserva su forma base.',present,['do not','does not','is not']),
  q('g06','Gramática','fill','Yesterday I ___ (write) a report.',['wrote'],'Write → wrote → written. Yesterday indica un hecho pasado.',past),
  q('g07','Gramática','fill','She has ___ (choose) the tool.',['chosen'],'Después de has en el perfecto se usa V3.',past),
  q('g08','Gramática','choice','We ___ the tests last night.',['ran'],'Run es irregular: run, ran, run.',past,['run','ran','running']),
  q('g09','Gramática','fill','They have ___ (send) the logs.',['sent'],'Send → sent → sent.',past),
  q('g10','Gramática','choice','I ___ testing when she called.',['was'],'Past Continuous: was/were + verbo en -ing.',past,['am','was','were']),
  q('g11','Gramática','fill','They had already ___ (leave) when I arrived.',['left'],'Past Perfect utiliza had + participio.',past),
  q('g12','Gramática','choice','I think it ___ rain tomorrow.',['will'],'Will + forma base expresa una predicción.',future,['was','will','did']),
  q('v01','Vocabulario','choice','¿Qué significa deadline?',['fecha límite'],'Deadline es la fecha límite de una tarea.',vocab,['horario','fecha límite','descanso']),
  q('v02','Vocabulario','fill','Reunión en inglés:',['meeting'],'Meeting significa reunión.',vocab),
  q('v03','Vocabulario','choice','¿Qué significa receipt?',['recibo'],'Receipt se usa para el recibo de una compra.',vocab,['descuento','recibo','moneda']),
  q('v04','Vocabulario','fill','Mejorar en inglés:',['improve'],'Improve significa mejorar.',vocab),
  q('v05','Vocabulario','choice','¿Qué significa thirsty?',['sediento'],'Thirsty expresa que tienes sed.',vocab,['cansado','hambriento','sediento']),
  q('v06','Vocabulario','fill','Habilidad en inglés:',['skill'],'Skill significa habilidad.',vocab),
  q('v07','Vocabulario','choice','¿Qué significa feedback?',['comentarios de mejora'],'Feedback son comentarios o retroalimentación.',vocab,['fecha límite','comentarios de mejora','salario']),
  q('v08','Vocabulario','fill','Aeropuerto en inglés:',['airport'],'Airport significa aeropuerto.',vocab),
  q('t01','Traducción','translation','Ayer ejecuté las pruebas.',['I ran the tests yesterday','Yesterday I ran the tests','I executed the tests yesterday','Yesterday I executed the tests'],'Past Simple: ran o executed para una acción terminada.',integrated),
  q('t02','Traducción','translation','Estaba estudiando cuando llamaste.',['I was studying when you called'],'Past Continuous + Past Simple para una interrupción.',integrated),
  q('t03','Traducción','translation','Ya había guardado el archivo cuando falló el servidor.',['I had already saved the file when the server crashed','I had already saved the file when the server failed'],'Had + saved expresa anterioridad respecto al fallo.',integrated),
  q('t04','Traducción','translation','Para las cinco habré terminado el reporte.',['I will have finished the report by five','I will have finished the report by 5'],'Future Perfect: will have + participio.',integrated),
  q('t05','Traducción','translation','¿Podrías repetir eso, por favor?',['Could you repeat that please','Could you please repeat that'],'Could you es una petición cortés.',integrated),
  q('t06','Traducción','translation','Hay menos errores y tenemos menos tiempo.',['There are fewer bugs and we have less time','There are fewer errors and we have less time'],'Fewer con sustantivos contables; less con incontables.',integrated),
  q('t07','Traducción','translation','Quiero que revises los registros.',['I want you to check the logs','I want you to review the logs'],'Want + objeto + infinitivo con to.',integrated),
  q('t08','Traducción','translation','No tienes que asistir.',['You do not have to attend',"You don't have to attend"],'Do not have to indica ausencia de obligación.',integrated)
];
