export type Task = {
  lesson: number;
  prompt: string;
  answer: string;
  options: string[];
  reason: {es: string; en: string};
};

function task(lesson: number, prompt: string, answer: string, b: string, c: string, es: string, en: string): Task {
  return {lesson, prompt, answer, options: [answer, b, c], reason: {es, en}};
}

export const blocks: Record<string, Task[]> = {
  fundamentals: [
    task(8, 'My friends ___ at home.', 'are', 'is', 'am', 'Friends es plural y lleva are.', 'Friends is plural and takes are.'),
    task(11, 'One child, two ___.', 'children', 'childs', 'childes', 'El plural irregular de child es children.', 'Children is the irregular plural of child.'),
    task(12, 'She needs ___ umbrella.', 'an', 'a', 'some', 'Umbrella comienza con un sonido vocálico.', 'Umbrella starts with a vowel sound.'),
    task(14, 'I know Luis. I see ___ every day.', 'him', 'he', 'his', 'Después de see se necesita un pronombre de objeto.', 'See needs an object pronoun here.'),
    task(3, 'Today is the ___ of May (3rd).', 'third', 'three', 'thirteen', 'Las fechas usan ordinales. 3rd se lee third.', 'Dates use ordinals. Read 3rd as third.'),
  ],
  'present-communication': [
    task(18, 'Our teacher ___ a new laptop.', 'has', 'have', 'having', 'Teacher es tercera persona singular.', 'Teacher is third person singular.'),
    task(21, '___ your brother live here?', 'Does', 'Do', 'Is', 'Con he se pregunta con does y el verbo base.', 'Use does with he and the base verb.'),
    task(22, 'Please ___ your homework.', 'do', 'make', 'take', 'La expresión habitual es do homework.', 'Do homework is the standard expression.'),
    task(26, 'Look! The children ___ outside right now.', 'are playing', 'plays', 'is playing', 'Children es plural. Usa are y el verbo en -ing.', 'Children is plural. Use are and the -ing form.'),
    task(65, 'I want ___ English.', 'to learn', 'learn', 'learning', 'Para expresar un deseo usamos want + to + verbo.', 'Use want followed by a to-infinitive for a desire.'),
  ],
  pronunciation: [
    task(28, 'Which word starts with /ʃ/?', 'ship', 'sip', 'chip', 'Sh en ship representa /ʃ/. Ch en chip representa /tʃ/.', 'Sh in ship is /ʃ/. Ch in chip is /tʃ/.'),
    task(28, 'Which word has a silent first letter?', 'know', 'now', 'no', 'La k inicial de know no se pronuncia.', 'The initial k in know is silent.'),
    task(29, 'Which word rhymes with see?', 'tea', 'head', 'day', 'Tea y see terminan en /iː/.', 'Tea and see end in /iː/.'),
    task(28, 'Which pair links a final consonant to an initial vowel?', 'pick up', 'go home', 'sit down', 'La /k/ final de pick se enlaza con la vocal de up.', 'The final /k/ of pick links to the vowel in up.'),
    task(29, 'Which word has the same vowel sound as rain?', 'train', 'bread', 'moon', 'Rain y train comparten el diptongo /eɪ/.', 'Rain and train share the diphthong /eɪ/.'),
  ],
  'verb-tenses': [
    task(55, 'Yesterday we ___ to the beach.', 'went', 'go', 'gone', 'Went es el pasado simple de go.', 'Went is the simple past of go.'),
    task(56, 'At noon yesterday, I ___ lunch when you called.', 'was eating', 'am eating', 'will eat', 'Was eating indica la acción en curso en el pasado.', 'Was eating describes an action in progress in the past.'),
    task(53, 'She has already ___ the email.', 'sent', 'send', 'sending', 'Después de has usamos el participio sent.', 'Use the past participle sent after has.'),
    task(57, 'The train had already ___ when we arrived.', 'left', 'leave', 'leaving', 'Had + left expresa una acción anterior a otra pasada.', 'Had left describes the earlier past event.'),
    task(61, 'By Friday, they will have ___ the project.', 'finished', 'finish', 'finishing', 'El futuro perfecto se forma con will have y participio.', 'Form the future perfect with will have and a past participle.'),
  ],
  grammar: [
    task(33, 'The meeting starts ___ 9 a.m.', 'at', 'on', 'in', 'Usamos at para una hora precisa.', 'Use at for a specific time.'),
    task(34, 'I took an umbrella ___ it was raining.', 'because', 'but', 'or', 'Because introduce la causa.', 'Because introduces a reason.'),
    task(36, '___ do you live? In Santiago.', 'Where', 'When', 'Who', 'Where pregunta por un lugar.', 'Where asks about a place.'),
    task(37, 'You should ___ a break.', 'take', 'to take', 'taking', 'Después de should usamos la forma base.', 'Use the base form after should.'),
    task(35, 'Choose the neutral statement.', 'She likes music.', 'Likes she music.', 'She music likes.', 'El orden habitual es sujeto, verbo y objeto.', 'The usual order is subject, verb and object.'),
  ],
  vocabulary: [
    task(40, 'Which one is a vegetable?', 'carrot', 'milk', 'rice', 'Carrot significa zanahoria.', 'A carrot is a root vegetable.'),
    task(42, 'What do you wear on your feet?', 'shoes', 'gloves', 'a scarf', 'Shoes son zapatos. Gloves son guantes.', 'Shoes go on your feet. Gloves go on your hands.'),
    task(43, 'Where do you usually cook?', 'kitchen', 'bedroom', 'garage', 'Kitchen significa cocina.', 'A kitchen is a room for preparing food.'),
    task(67, 'You pay $10 for a $7 sandwich. Your change is ___.', '$3', '$7', '$17', 'Change es la devuelta. Diez menos siete son tres.', 'Change is the amount returned. Ten minus seven is three.'),
    task(70, 'Daniel is 34. He is in his ___.', 'thirties', 'twenties', 'forties', 'Thirties abarca de 30 a 39 años.', 'Your thirties run from age 30 to 39.'),
  ],
  'professional-english': [
    task(47, 'The actual result differs from the ___ result.', 'expected', 'expect', 'expecting', 'Expected result es el resultado esperado.', 'The expected result describes what should happen.'),
    task(47, 'The test failed again. Can you ___ the bug?', 'reproduce', 'attend', 'arrive', 'Reproduce a bug significa provocar el mismo fallo de nuevo.', 'Reproduce a bug means trigger the same failure again.'),
    task(48, 'You did not hear a colleague. What do you say?', 'Could you repeat that, please?', 'I agree completely.', 'See you tomorrow.', 'Could you repeat that pide una repetición con cortesía.', 'Could you repeat that politely asks to hear something again.'),
    task(49, 'The fix is ready. Please ___ the tests again.', 'run', 'write to', 'listen to', 'Run the tests significa ejecutar las pruebas.', 'Run the tests means execute them.'),
    task(48, 'You need clarification. Which question helps?', 'What do you mean by that?', 'What time is it?', 'Where is my desk?', 'What do you mean pide que aclaren el significado.', 'What do you mean asks someone to explain their meaning.'),
  ],
};

export function score(tasks: Task[], answers: string[]) {
  return tasks.reduce((total, row, index) => total + Number(answers[index] === row.answer), 0);
}
