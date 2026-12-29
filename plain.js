/* Plain-language layer: this app's own wording, kept apart from the condensed classical readings. */
(function (root) {
const C = typeof module === 'object' && module.exports ? require('./content.js') : root.Content;
C.PI = {
  Su: ['Confidence, father, government, health and leadership', 'The Sun is the king among the planets. Where it sits shows where you want respect.'],
  Mo: ['Mind, feelings, mother, sleep and the public', 'The Moon is the other royal planet. It shows what makes you feel safe. In Indian astrology it matters as much as the Sun.'],
  Ma: ['Energy, courage, land, brothers and machines', 'Mars is the soldier. It gives drive, and heat when badly placed.'],
  Me: ['Intelligence, speech, study, business and accounts', 'Mercury is the prince. It shows how you learn, talk and trade.'],
  Ju: ['Wisdom, children, teachers, money and blessings', 'Jupiter is the teacher. It is the most helpful planet and protects what it looks at.'],
  Ve: ['Love, marriage, comfort, vehicles, art and beauty', 'Venus is the adviser. It shows what you enjoy and how you love.'],
  Sa: ['Hard work, patience, service, delay and discipline', 'Saturn is the servant. It is slow and strict, but what it gives lasts.'],
  Ra: ['Ambition, foreign places, technology and sudden change', 'Rahu is not a solid planet. It is one of the two points in the sky where eclipses happen. It makes you want more.'],
  Ke: ['Letting go, spiritual life, research and hidden skill', 'Ketu is the eclipse point opposite Rahu. It makes you lose interest in the surface and look deeper.']
};
C.DW = {
  exalted: 'It is in its best sign, where it is happiest (exalted).', moola: 'It is in one of its favourite signs (moolatrikona).', own: 'It is in its own sign, like a person at home.',
  greatfriend: 'It is in the sign of a close friend, so it is comfortable.', friend: 'It is in a friend\'s sign, so it is comfortable.', neutral: 'It is in a neutral sign, neither helped nor blocked.',
  enemy: 'It is in a sign where it is not very comfortable.', greatenemy: 'It is in a sign where it is uncomfortable.', debilitated: 'It is in its weakest sign (debilitated).', node: 'Rahu and Ketu are judged by the house they sit in.'
};
// h: houses and weights, k: planets that stand for the topic, re: which classical statements speak about it
C.T = {
  health: { t: 'Health', h: [[1, .5], [6, .25], [8, .25]], k: ['Su', 'Mo'], re: /health|illness|\bill\b|unwell|bodily|energy|eyes?\b|digest|injur|constitution|stomach|sleep|ailment|strength|strong|chest|accident/i,
    good: ['Your health looks good overall', 'You have good natural strength and recover well. Keep simple habits and it should stay that way.'],
    mixed: ['Your health is fair, with ups and downs', 'You are well most of the time, but tiredness or small problems return when routine slips. Regular food, sleep and walking make a real difference for you.'],
    care: ['Your health needs regular care', 'Your chart asks you to look after yourself before a problem appears. Do not ignore small complaints, and give your body proper rest.'],
    tips: ['Keep fixed times for food and sleep.', 'Walk or stretch every day.', 'Get a yearly check-up, even when you feel well.'],
    note: 'This is not medical advice. For any symptom, see a doctor, whatever the chart says. Never stop a medicine because of a reading.' },
  money: { t: 'Money', h: [[2, .5], [11, .5]], k: ['Ju'], re: /wealth|money|\brich|prosper|propert|earn|spend|\bgain|bets\b/i,
    good: ['Your money side is strong', 'Income tends to grow and you can build savings. Steady saving will do more for you than big risks.'],
    mixed: ['Money comes, but it also goes', 'You can earn well enough, but holding on to it takes effort. Put savings aside first, then spend.'],
    care: ['Money needs careful planning', 'Savings are slow to build and expenses can arrive together. A simple budget and fewer loans will protect you.'],
    tips: ['Save a fixed amount on the day income arrives.', 'Do not lend money you cannot afford to lose.', 'Put every money agreement in writing.'],
    note: 'This is not financial advice. Do not invest, borrow or lend because of a reading.' },
  marriage: { t: 'Marriage', h: [[7, 1]], k: ['Ve', 'Ju'], re: /marri|spouse|partner|romance|\blove\b|relationship/i,
    good: ['Marriage is a support in your life', 'Your chart shows a capable, caring partner and a bond that helps you grow. Give it time and respect and it stays strong.'],
    mixed: ['Marriage is good, with some adjustment', 'There is affection, but both people need space. The first years, and times of change, ask for patience.'],
    care: ['Marriage asks for patience', 'Delay or differences are possible. This does not mean a bad marriage. Choosing slowly and speaking openly matter most.'],
    tips: ['Talk about money and family duties openly.', 'Do not decide anything in anger.', 'Judge a person by how they behave, not by a chart alone.'],
    note: 'A chart cannot tell you whether a person is right for you. If anyone is unsafe at home, please seek help from people you trust.' },
  job: { t: 'Job and career', h: [[10, .75], [6, .25]], k: ['Sa', 'Su'], re: /\bwork|honour|authority|fame|famous|position|office|undertak|\btrad|commander|ruler|service|serving|in power|well known/i,
    good: ['Your career side is strong', 'Work brings you position and respect. Seniors notice you, and responsibility suits you.'],
    mixed: ['Your career grows step by step', 'Progress is real but not sudden, and there may be a change of direction. Being reliable is what lifts you.'],
    care: ['Career success comes with patience', 'Recognition may be slow and seniors can be difficult. Skill and steady effort bring results later rather than sooner.'],
    tips: ['Build one skill deeply.', 'Keep a record of the work you have done.', 'Leave a job only when the next one is ready.'],
    note: 'Results depend on your preparation and effort. Use this for encouragement, not to decide whether to apply.' },
  family: { t: 'Family', h: [[4, .5], [2, .3], [5, .2]], k: ['Mo'], re: /family|mother|father|sibling|\bhome\b|relatives|parents|children/i,
    good: ['Family is a real support for you', 'Home gives you strength and people stand by you. Your presence keeps others together.'],
    mixed: ['Family is loving, with some strain', 'There is care on all sides, but also differences or distance at times. Small, regular contact helps.'],
    care: ['Family peace needs your effort', 'Misunderstandings or distance are possible. Calm words and patience will do more than winning an argument.'],
    tips: ['Call or sit with elders regularly.', 'Keep money matters between relatives clear.', 'Let small arguments go.'], note: '' },
  study: { t: 'Studies and exams', h: [[5, .45], [4, .2], [6, .35]], k: ['Me', 'Ju'], re: /learn|intellig|educat|scholar|clever|stud(y|ies)|rivals|opponents|judgment|well read|\bmind\b/i,
    good: ['Studies and exams are well supported', 'You learn quickly and do well against competition. Regular revision turns this into results.'],
    mixed: ['You can do well with steady effort', 'You have the ability, but focus comes and goes. Fixed daily hours suit you better than long, last-minute study.'],
    care: ['Studies need extra discipline', 'Concentration wanders and results may lag behind effort. Short daily sessions, tests and a good teacher help most.'],
    tips: ['Study at the same time every day.', 'Take a practice test every week.', 'Revise old topics before starting new ones.'],
    note: 'No chart can decide an exam result. Preparation does.' }
};
// lower quarter / upper third of 12,000 random charts, so each topic is judged against typical charts
const CUT = {"health":[1.06,2.88],"money":[1.25,3.38],"marriage":[-0.63,2.25],"job":[1.19,3.38],"family":[0.47,2.25],"study":[0.97,2.75]};
for (const k in CUT) C.T[k].cut = CUT[k];
C.MORE = [[4, 'Home and property'], [5, 'Children'], [3, 'Brothers, sisters and courage'], [9, 'Luck, father and faith'], [11, 'Friends and hopes'], [12, 'Travel, expenses and peace'], [8, 'Sudden changes']];
C.HELP = [
  ['What is a birth chart?', 'A map of where the Sun, Moon and planets were at the moment you were born. It has 12 parts called houses. Each house stands for a part of life, such as money or marriage.'],
  ['What is the Lagna?', 'The sign that was rising in the east when you were born. It is your first house, and the other houses are counted from it. It changes about every two hours, which is why the birth time matters.'],
  ['What is a sign (rashi)?', 'The sky is divided into 12 equal parts, from Mesha (Aries) to Meena (Pisces). In India, "my rashi" usually means the sign the Moon was in.'],
  ['What is a nakshatra?', 'A smaller part of the sky. There are 27. The one the Moon was in when you were born is your birth star.'],
  ['What is a period (dasha)?', 'Life is divided into long periods, each led by one planet and lasting 6 to 20 years. Inside each are smaller periods. Astrologers use them to judge when things may happen.'],
  ['What is a yoga here?', 'A special combination of planets. It has nothing to do with exercise. Some help, and some make things harder.'],
  ['What is Sade Sati?', 'About seven and a half years when Saturn passes near your birth Moon. It is known as a time of hard work and patience. Most people go through it two or three times.'],
  ['What if I do not know the birth time?', 'Tick "I don\'t know the time". The app then counts from your Moon instead of your Lagna. You can add the time later.']
];
if (typeof module === 'object' && module.exports) module.exports = C;
})(typeof self !== 'undefined' ? self : this);
