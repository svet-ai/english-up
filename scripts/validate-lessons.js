const fs = require('fs');
const vm = require('vm');
const source = fs.readFileSync('www/lessons-data.js', 'utf8');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const lessons = context.window.LESSON_BANK;
if (!Array.isArray(lessons)) throw new Error('LESSON_BANK was not created');
if (lessons.length !== 10080) throw new Error(`Expected 10080 lessons, got ${lessons.length}`);
const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const questionStems = new Set();
const lessonWordSets = new Set();
for (const level of levels) {
  const levelLessons = lessons.filter(x => x.level === level);
  if (levelLessons.length !== 1680) throw new Error(`${level}: expected 1680 lessons, got ${levelLessons.length}`);
  if (levelLessons.some(x => x.level !== level)) throw new Error(`Level filter failure for ${level}`);
}
for (const [i, lesson] of lessons.entries()) {
  if (!lesson.id || !lesson.level || !lesson.title || !lesson.desc || !lesson.focus || !lesson.grammar || !lesson.example) {
    throw new Error(`Lesson ${i + 1} is missing required text fields`);
  }
  if (!Array.isArray(lesson.words) || lesson.words.length !== 5) throw new Error(`Lesson ${lesson.id} must have 5 vocabulary items`);
  if (!Array.isArray(lesson.q) || lesson.q.length !== 5) throw new Error(`Lesson ${lesson.id} must have 5 task types`);
  for (const field of ['lessonGoal','grammarTip','speakingTask','writingTask','passage','dialogue']) if (!lesson[field]) throw new Error(`Lesson ${lesson.id} missing ${field}`);
  const wordSet = `${lesson.level}|${lesson.title.split(' — ')[0]}|${lesson.words.map(w => w[0]).sort().join('|')}`;
  if (lessonWordSets.has(wordSet)) throw new Error(`Repeated complete vocabulary set: lesson ${lesson.id}`);
  lessonWordSets.add(wordSet);
  for (const q of lesson.q) {
    if (!q.type || !q.label || !q.prompt || !Array.isArray(q.options) || q.options.length !== 3 || !q.options.includes(q.answer)) throw new Error(`Lesson ${lesson.id} has an invalid ${q.type || 'unknown'} task`);
    if (new Set(q.options).size !== q.options.length) throw new Error(`Lesson ${lesson.id} has duplicate answer options`);
    if (questionStems.has(q.prompt)) throw new Error(`Repeated question: ${q.prompt}`);
    questionStems.add(q.prompt);
  }
}
console.log(`Curriculum OK: ${lessons.length} lessons; 1,680 per level; unique five-word sets per topic and level; ${questionStems.size} distinct task prompts across five task types per lesson.`);
