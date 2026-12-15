// Unit tests built from the "Check your progress" pages of the uploaded Cambridge Primary Learner's Books.
(function init() {
if (!window.MathBank) return setTimeout(init, 50);
const { num, txt, ch, clock, bar, shape, table } = window.MathBank.h;
const TF = (p, isTrue) => ch(p, isTrue ? 'True' : 'False', [isTrue ? 'False' : 'True'], { keepOrder: true });
const YN = (p, yes, why) => ch(p, yes ? `Yes${why ? ' — ' + why : ''}` : `No${why ? ' — ' + why : ''}`, [yes ? 'No' : 'Yes'], { keepOrder: false });
const T = txt;
const U = (stage, list) => { const S = window.MathBank.TESTS; S[stage] = S[stage] || []; list.forEach(([n, name, fn]) => S[stage].push({ id: `u${stage}-${n}`, name: `Unit ${n} · ${name}`, src: `Learner's Book Unit ${n}`, fn })); };

// ---------- Stage 1 ----------
const S1 = window.MathBank.TESTS[1] = window.MathBank.TESTS[1] || [];
[
  ['n2', 'Odd, even and counting', () => [
    ch('Is 8 odd or even?', 'even', ['odd'], { keepOrder: true }), ch('Is 15 odd or even?', 'odd', ['even'], { keepOrder: true }), ch('Is 13 odd or even?', 'odd', ['even'], { keepOrder: true }),
    ch('Mrs Odd always pegs an odd number of socks. She washes 14 socks. Will she peg them all?', 'No — 14 is even', ['Yes — 14 is odd']),
    num('There are 6 pairs of shoes. How many shoes is that?', 12, { unit: 'shoes' }),
    num('What is two more than 14?', 16), num('What is two fewer than 14?', 12), num('What is ten fewer than 13?', 3),
  ]],
  ['p1', 'Position and order', () => [
    num('What number is between 7 and 9?', 8), num('What number is between 3 and 5?', 4),
    ch('Which word tells you something is on top of the table?', 'on', ['under', 'behind']),
    ch('What comes after 1st, 2nd, 3rd?', '4th', ['5th', '3rd']), ch('What comes just before 9th?', '8th', ['10th', '7th']),
  ]],
  ['p2', 'Directions and turns', () => [
    ch('You face forward and turn left. Then you turn left again. Which way do you face now?', 'backward', ['forward', 'left', 'right']),
    num('How many quarter turns to face the same way again?', 4),
  ]],
  ['m1', 'Length and height', () => [
    ch('Frog A is 8 cm, frog B is 5 cm, frog C is 11 cm. Which frog is shortest?', 'B', ['A', 'C'], { keepOrder: true }),
    ch('Ostrich A is 2 m, B is 3 m, C is 1 m. Which ostrich is tallest?', 'B', ['A', 'C'], { keepOrder: true }),
    ch('Crocodile A is 4 m, B is 6 m, C is 5 m. Which is longest?', 'B', ['A', 'C'], { keepOrder: true }),
  ]],
  ['m2', 'Mass and capacity', () => [
    ch('The elephant is ☐ than the snake.', 'heavier', ['lighter'], { keepOrder: true }), ch('The flower is ☐ than the tree.', 'lighter', ['heavier'], { keepOrder: true }),
    ch('The car is ☐ than the plane.', 'lighter', ['heavier'], { keepOrder: true }),
    ch('What would you use to measure the length of a snake?', 'a ruler', ['a measuring jug', 'scales']),
    ch('What would you use to measure the mass of a bag of flour?', 'scales', ['a ruler', 'a measuring jug']),
  ]],
  ['t1', 'Days and o\'clock', () => [
    ch('What day comes after Monday?', 'Tuesday', ['Sunday', 'Wednesday']), ch('What day comes after Saturday?', 'Sunday', ['Friday', 'Monday']),
    ch('A café opens on Tuesday, Wednesday and Thursday. Is it open on Friday?', 'No', ['Yes'], { keepOrder: true }),
    ch('What time does the clock show?', "3 o'clock", ["12 o'clock", "half past 3"], { visual: clock(3, 0) }),
    ch('What time does the clock show?', 'half past 7', ["7 o'clock", 'half past 6'], { visual: clock(7, 30) }),
  ]],
  ['t2', 'Days and months', () => [
    ch('Today is Tuesday. What was yesterday?', 'Monday', ['Wednesday', 'Sunday']), ch('Today is Friday. What will tomorrow be?', 'Saturday', ['Thursday', 'Sunday']),
    ch('Which is a month of the year?', 'September', ['Tuesday', 'Sunday', 'Friday']), num('How many months are in a year?', 12),
  ]],
  ['f1', 'Halves', () => [
    ch('Is this bar split into halves?', 'Yes', ['No'], { visual: bar(2, 1), keepOrder: true }), ch('Is half of this bar shaded?', 'No', ['Yes'], { visual: bar(4, 1), keepOrder: true }),
  ]],
  ['f2', 'Halves of amounts', () => [
    num('A farmer has 10 sheep and 2 fields. He puts half in each field. How many in each field?', 5), num('Lomi shares 6 sandwiches equally with her friend. How many does each get?', 3),
    num('They share 4 apples equally. How many each?', 2), num('Half of 2 bottles of water is ☐', 1),
  ]],
  ['g1', '3D shapes', () => [
    ch('Which shape has 6 faces?', 'cube', ['sphere', 'cylinder']), ch('Which shape has no flat faces?', 'sphere', ['cube', 'cylinder']),
    ch('Which shape has some flat faces and a curved surface?', 'cylinder', ['cube', 'sphere']), ch('Which shape has 4 sides?', 'square', ['triangle', 'circle'], { visual: shape(4) }),
  ]],
  ['g2', '2D shapes', () => [
    ch('What is the name of this shape?', 'triangle', ['square', 'circle'], { visual: shape(3) }),
    ch('Which shape has a curved surface?', 'sphere', ['cube', 'square-based pyramid']), ch('The flat part of a cube is called a…', 'face', ['edge', 'corner']),
  ]],
  ['st1', 'Sorting and Venn diagrams', () => [
    ch('In a Venn diagram labelled "red", where does a blue bear go?', 'outside the circle', ['inside the circle']),
    ch('Is 10 a number that is "more than 5"?', 'Yes', ['No'], { keepOrder: true }),
  ]],
].forEach(([id, name, fn]) => S1.push({ id: 'u1-' + id, name, src: "Learner's Book", fn }));

// ---------- Stage 2 ----------
const S2 = window.MathBank.TESTS[2] = window.MathBank.TESTS[2] || [];
[
  ['n4', 'Adding, subtracting and fractions', () => [
    num('43 + 35 = ☐', 78), num('55 + 42 = ☐', 97), num('89 − 46 = ☐', 43), num('76 − 41 = ☐', 35),
    num('24, 35 and 59 make a fact family. 59 − 24 = ☐', 35), num('Fact family: 35 + 24 = ☐', 59), num('59 − 35 = ☐', 24),
    num('1/2 of 12 = ☐', 6), num('1/4 of 12 = ☐', 3), num('12 ÷ 4 = ☐', 3),
  ]],
  ['t2', 'Time', () => [
    ch('Which time does this clock show?', 'quarter to 11', ['quarter past 11', 'quarter to 12', 'half past 10'], { visual: clock(10, 45) }),
    T('Write 25 minutes past 3 as a digital time (like 4:10).', '3:25', { kind: 'time12' }),
    T('Write 20 minutes to 12 as a digital time.', '11:40', { kind: 'time12' }),
    T('Write 5 minutes to 6 as a digital time.', '5:55', { kind: 'time12' }),
    T('Write quarter past 9 as a digital time.', '9:15', { kind: 'time12' }),
    ch('Sofia brushes her teeth at 10 minutes past 8. Which times of day could it be?', 'morning or evening', ['afternoon only', 'midnight', 'lunchtime']),
    T('What time does this clock show? (like 4:10)', '7:20', { kind: 'time12', visual: clock(7, 20) }),
  ]],
  ['m2', 'Capacity and mass', () => [
    ch('Which holds more: two 2-litre bottles, or one 4-litre bottle?', 'They hold the same', ['Two 2-litre bottles', 'One 4-litre bottle']),
    num('Pancakes for 10 people need 4 cups of flour. How many cups for 5 people?', 2, { unit: 'cups' }),
    num('Pancakes for 10 people need 4 cups of flour. How many cups for 20 people?', 8, { unit: 'cups' }),
    num('Pancakes for 10 people need 1 litre of milk. How many litres for 20 people?', 2, { unit: 'litres' }),
    num('Pancakes for 10 people need 2 eggs. How many eggs for 20 people?', 4, { unit: 'eggs' }),
    ch('Which would you use to measure millilitres?', 'a measuring jug', ['a ruler', 'a clock', 'a thermometer']),
    num('A scale goes up in 5s: 0, 5, 10, 15, 20, 25. The pointer is one small step past 20. If each small step is 1 kg, what does it show?', 21, { unit: 'kg' }),
  ]],
  ['g2', 'Angles, turns and circles', () => [
    num('How many quarter turns make a full turn?', 4),
    ch('A spot is at the top. It makes a quarter turn clockwise. Where is it now?', 'on the right', ['on the left', 'at the bottom', 'at the top']),
    ch('A spot is at the top. It makes a quarter turn anticlockwise. Where is it now?', 'on the left', ['on the right', 'at the bottom', 'at the top']),
    ch('The centre of a circle is…', 'the point the same distance from every part of the edge', ['any point on the edge', 'the top of the circle']),
    num('How many right angles does a square have?', 4, { visual: shape(4) }),
  ]],
  ['p1', 'Chance and patterns', () => [
    ch('There are 9 cookies in a jar. 6 are chocolate chip. If I pick one without looking, will it be chocolate chip?', 'likely', ['impossible', 'certain']),
    ch('Whales grow wings and fly.', 'impossible', ['might happen', 'certain']),
    ch('It could rain tomorrow.', 'might happen', ['impossible', 'certain']),
    ch('What comes next? red, blue, red, blue, red, …', 'blue', ['red', 'green']),
    num('What comes next? 2, 4, 6, 8, ☐', 10),
  ]],
  ['s1', 'Symmetry, position and movement', () => [
    num('How many lines of symmetry does a square have?', 4, { visual: shape(4) }),
    ch('A shape makes a half turn. How far has it turned?', 'two quarter turns', ['one quarter turn', 'a full turn']),
    ch('Which letter has a line of symmetry?', 'A', ['F', 'G', 'J']),
    ch('Pattern: cat, cat, dog, cat, cat, dog, cat, … What are the next two?', 'cat, dog', ['dog, cat', 'cat, cat']),
  ]],
].forEach(([id, name, fn]) => S2.push({ id: 'u2-' + id, name, src: "Learner's Book", fn }));

// ---------- Stage 3 ----------
U(3, [
  [1, 'Numbers to 1000', () => [
    num('In a 1 to 1000 number grid, what number is just below 384?', 394), num('What number is just to the right of 765?', 766),
    num('What is the value of the 7 in 567?', 7), num('What is the value of the 6 in 674?', 600), num('What is the value of the 9 in 923?', 900),
    num('Round 234 to the nearest 10.', 230), num('Round 471 to the nearest 100.', 500), num('Round 896 to the nearest 10.', 900),
    num('Round 750 to the nearest 100.', 800), num('Round 987 to the nearest 100.', 1000),
  ]],
  [2, 'Addition, subtraction and money', () => [
    num('A baker made 147 lemon cakes and 225 fruit cakes. How many cakes is that?', 372, { unit: 'cakes' }),
    num('384 children visited the museum. 158 went back to school. How many were still at the museum?', 226, { unit: 'children' }),
    num('Bao pays with a $50 note. He gets $24 change. How much does the jacket cost?', 26, { unit: 'dollars' }),
    ch('Estimate 147 + 225.', 'about 370', ['about 270', 'about 470']),
  ]],
  [3, 'Multiplication and division', () => [
    num('8 × 10 = ☐', 80), num('27 × 10 = ☐', 270), num('9 × 5 = ☐', 45), num('4 × 8 = ☐', 32), num('6 × 7 = ☐', 42), num('8 × 6 = ☐', 48), num('3 × 9 = ☐', 27),
    { prompt: 'Pick all the numbers that are multiples of 2, 5 and 10.', type: 'multi', kind: 'multi', choices: ['32', '50', '125', '288', '340', '95', '580', '700'], answer: ['50', '340', '580', '700'], show: '50, 340, 580, 700' },
    T('The term-to-term rule is + 6. Start at 7. Write the next five numbers, separated by commas.', '13, 19, 25, 31, 37', { kind: 'list' }),
  ]],
  [4, '3D shapes', () => [
    ch('What is the difference between a prism and a pyramid?', 'A prism has the same shape at both ends; a pyramid meets at a point', ['A pyramid has no faces', 'A prism always has a circle face']),
    num('How many faces does a cube have?', 6), num('How many faces does a square-based pyramid have?', 5),
    ch('Which shape is NOT a prism or a pyramid?', 'sphere', ['cube', 'triangular prism', 'square-based pyramid']),
  ]],
  [5, 'Measurement, area and perimeter', () => [
    num('Round 247 cm to the nearest half metre.', 2.5, { unit: 'm' }), num('Round 724 cm to the nearest metre.', 7, { unit: 'm' }), num('Round 923 cm to the nearest metre.', 9, { unit: 'm' }),
    num('A rectangle is 7 m by 8 m. What is its perimeter?', 30, { unit: 'm' }),
    num('A square has a perimeter of 24 units. What is its area?', 36, { unit: 'square units' }),
    num('A square has a perimeter of 60 cm. How long is each side?', 15, { unit: 'cm' }),
  ]],
  [6, 'Fractions of shapes', () => [
    T('What fraction of the whole rectangle is shaded?', '3/10', { kind: 'frac', visual: bar(10, 3) }),
    T('If 2 more boxes are shaded, what fraction is shaded now?', '5/10', { kind: 'frac', visual: bar(10, 3) }),
    T('A hexagon is split into 6 equal parts. 2 are coloured. What fraction is coloured?', '2/6', { kind: 'frac', visual: shape(6) }),
    T('A pentagon is split into 5 equal parts. 2 are coloured. What fraction is coloured?', '2/5', { kind: 'frac', visual: shape(5) }),
  ]],
  [7, 'Tally charts and frequency tables', () => {
    const scores = table(['', '', '', '', '', '', '', ''], [['40', '90', '30', '90', '40', '60', '30', '80'], ['60', '60', '80', '50', '40', '80', '40', '80'], ['50', '70', '80', '90', '90', '80', '40', '70']]);
    return [
      num('Test scores: how many learners scored 40?', 5, { visual: scores }), num('How many learners scored 80?', 6, { visual: scores }), num('How many learners scored 90?', 4, { visual: scores }),
      num('Which score did the most learners get?', 80, { visual: scores }),
      num('29 people like grapes. Two more people like bananas than grapes. How many like bananas?', 31),
    ];
  }],
  [8, 'Time', () => [
    T('Write seven minutes past five as a digital time.', '5:07', { kind: 'time12' }),
    T('Write twenty-four minutes to three as a digital time.', '2:36', { kind: 'time12' }),
    T('Write twelve minutes to eleven as a digital time.', '10:48', { kind: 'time12' }),
    T('Write the time shown on the clock.', '8:35', { kind: 'time12', visual: clock(8, 35) }),
    ch('Which time is between 8 o\'clock and 10 o\'clock?', '9:20', ['7:50', '10:15', '11:05']),
  ]],
  [9, 'More addition and subtraction', () => [
    num('263 + 174 = ☐', 437), num('475 + 353 = ☐', 828), num('358 − 187 = ☐', 171), num('736 − 472 = ☐', 264),
    num('Ebele says the complement of 19 to 100 is 91. What should it be?', 81), num('What is the complement of 77 to 100?', 23), num('What is the complement of 440 to 1000?', 560), num('What is the complement of 288 to 1000?', 712),
    num('370 + 290 = ☐', 660), num('740 − 460 = ☐', 280), num('370 + ☐ = 730', 360), num('820 − ☐ = 470', 350),
  ]],
  [10, 'More multiplication and division', () => [
    num('45 × 3 = ☐', 135), T('64 ÷ 5 = ☐ remainder ☐ (type like 12 r 3)', '12 r 4', { kind: 'rem' }), T('37 ÷ 3 = ?', '12 r 1', { kind: 'rem' }),
    ch('Wenkai shares 37 eggs into boxes of 3. How many boxes does he need for all the eggs?', '13', ['12', '11']),
    ch('Which division gives the greater answer?', '72 ÷ 3', ['72 ÷ 4']),
  ]],
  [11, 'More fractions', () => [
    ch('Put these in order, smallest to greatest: 1/2, 1/10, 1/4, 1/3, 1/5', '1/10, 1/5, 1/4, 1/3, 1/2', ['1/2, 1/3, 1/4, 1/5, 1/10', '1/10, 1/4, 1/5, 1/3, 1/2']),
    ch('1/4 ☐ 1/3', '<', ['>', '='], { keepOrder: true }), ch('4/5 ☐ 2/5', '>', ['<', '='], { keepOrder: true }), ch('5/10 ☐ 1/2', '=', ['<', '>'], { keepOrder: true }), ch('2/3 ☐ 3/4', '<', ['>', '='], { keepOrder: true }),
    T('8/10 − 6/10 = ☐', '2/10', { kind: 'frac' }), T('1/3 + 1/3 = ☐', '2/3', { kind: 'frac' }), T('1 − 1/4 = ☐', '3/4', { kind: 'frac' }), num('3/5 + 2/5 = ☐ (a whole number)', 1),
  ]],
  [12, 'Mass, capacity and temperature', () => [
    num('A plum weighs about 50 grams. How much would eight plums weigh?', 400, { unit: 'g' }),
    num('A medicine bottle holds 55 ml. Chiwitel takes 5 ml a day. How many days until it is finished?', 11, { unit: 'days' }),
    num("Aisha's snail crawls 48 cm. Erik's snail crawls 72 cm. How much farther does Erik's snail crawl?", 24, { unit: 'cm' }),
    num('This morning it was 18 °C. It went up 7 °C by 3 o\'clock, then down 1 °C every hour until midnight. What is the temperature at midnight?', 16, { unit: '°C' }),
    ch('Which container has more: 755 ml or 325 ml?', '755 ml', ['325 ml']),
  ]],
  [13, 'Calendars and timetables', () => {
    const tt = table(['Station', '1st', '2nd', '3rd', '4th'], [['Blueberry Hill', '7:30', '8:05', '8:25', '9:20'], ['Sunny Meadow', '7:47', '–', '8:42', '9:39'], ['Redwood Place', '8:00', '8:40', '8:59', '10:00']]);
    return [
      num("Ebele's holiday starts on 12th March and lasts until the end of 25th March. How many days is that?", 14, { unit: 'days' }),
      T('Grandma goes from Blueberry Hill to Sunny Meadow. What time does the earliest train leave?', '7:30', { kind: 'time12', visual: tt }),
      T('Grandad missed the earliest train from Sunny Meadow. What time is the next train?', '8:42', { kind: 'time12', visual: tt }),
      num('How long is his journey from Sunny Meadow to Redwood Place?', 17, { unit: 'minutes', visual: tt }),
      ch('Which train takes the longest from Blueberry Hill to Redwood Place?', '4th train', ['1st train', '2nd train', '3rd train'], { visual: tt, keepOrder: true }),
    ];
  }],
  [14, 'Angles, direction and movement', () => [
    num('How many right angles are inside a rectangle?', 4), ch('Which direction is opposite east?', 'west', ['north', 'south']),
    ch('You face north and make a quarter turn clockwise. Which way do you face?', 'east', ['west', 'south']),
    ch('Is this angle bigger or smaller than a right angle: the corner of a triangle with all sides equal?', 'smaller', ['bigger', 'the same']),
  ]],
  [15, 'Graphs', () => [
    { prompt: 'Which numbers are odd AND multiples of 5? Pick all.', type: 'multi', kind: 'multi', choices: ['10', '25', '8', '5', '31', '35', '40', '19'], answer: ['25', '5', '35'], show: '25, 5, 35' },
    ch('Which shape goes in "2D, does not have vertices"?', 'circle', ['square', 'cube', 'sphere']),
    ch('Which shape goes in "not 2D, has vertices"?', 'cube', ['circle', 'sphere', 'triangle']),
  ]],
  [16, 'Chance', () => [
    ch('You will meet a unicorn.', 'will not happen', ['may happen', 'will happen'], { keepOrder: true }),
    ch('You will see a rainbow.', 'may happen', ['will not happen', 'will happen'], { keepOrder: true }),
    ch('Cards 1 to 7 face down. Turn two over. Will they total 10?', 'may happen', ['will not happen', 'will happen'], { keepOrder: true }),
    ch('Cards 4 to 10 face down. Turn two over. Will they total 20?', 'will not happen — the biggest total is 19', ['may happen', 'will happen']),
  ]],
  [17, 'Pattern and symmetry', () => [
    num('How many lines of symmetry does a rectangle have?', 2), num('How many lines of symmetry does a square have?', 4, { visual: shape(4) }),
    ch('Which letter has a vertical line of symmetry?', 'M', ['F', 'R', 'S']),
  ]],
]);

// ---------- Stage 4 ----------
U(4, [
  [1, 'Numbers and the number system', () => [
    ch('Sequence 401, 404, 407, 410, … (add 3). Which number does NOT belong?', '430', ['422', '428', '434']),
    num('70, 120, 170, … (add 50). What is the first number greater than 500?', 520),
    num('Iceland is −1 °C. Mongolia is 31 °C colder. What is the temperature in Mongolia?', -32, { unit: '°C' }),
    num('Write in digits: three hundred and thirty-five thousand, two hundred and seventy-one.', 335271),
    num('Write in digits: one hundred and five thousand and fifty.', 105050),
    ch('Martha scored 1646. Which is NOT a correct way to show it?', '1000 + 606 + 4', ['1000 + 600 + 40 + 6', '1000 + 600 + 46', '1000 + 606 + 40']),
    ch('Which is 100 times larger than five hundred and fifty-five?', '55,500', ['5,550', '555,000', '555']),
    num('☐ ÷ 10 = 54', 540), num('307 × ☐ = 3070', 10), num('3400 ÷ ☐ = 34', 100),
    num('What temperature is 5 degrees warmer than −1 °C?', 4, { unit: '°C' }), num('What temperature is 10 degrees cooler than 0 °C?', -10, { unit: '°C' }),
  ]],
  [2, 'Time and timetables', () => [
    T('Write quarter to twelve in the morning as a 24-hour time.', '11:45', { kind: 'time' }),
    num('60 months = ☐ years', 5), num('72 hours = ☐ days', 3), num('84 days = ☐ weeks', 12),
    num('Bruno leaves school at ten past three and arrives home at ten to four. How many minutes does it take?', 40, { unit: 'minutes' }),
    num('Leila swims every day from Monday 2 December to Friday 6 December. How many days?', 5, { unit: 'days' }),
    num('Ahmed joins a gym club from 1 April to 30 June. How many months is this?', 3, { unit: 'months' }),
    num('Ros works from Wednesday 11 September to Tuesday 8 October. How many weeks?', 4, { unit: 'weeks' }),
    ...(() => { const tt = table(['Stop', 'Bus 1', 'Bus 2', 'Bus 3'], [['Oldcastle', '07:09', '07:53', '11:10'], ['Diddlington', '07:21', '08:05', '11:22'], ['Lenford', '07:44', '08:28', '11:45']]); return [
      num('How long does it take to travel from Oldcastle to Diddlington?', 12, { unit: 'minutes', visual: tt }),
      num('How long does it take from Oldcastle to Lenford?', 35, { unit: 'minutes', visual: tt })]; })(),
  ]],
  [3, 'Addition and subtraction', () => [
    num('100 − ☐ = 58', 42), num('2 + 20 + ☐ = 100', 78),
    num('245 chairs are needed. 169 are already in place. How many more are needed?', 76, { unit: 'chairs' }),
    num('A library has 387 books. They are given 79 more. How many books now?', 466, { unit: 'books' }),
    num('Bashir says, "If I add 26 to my number, the answer is 95." What is his number?', 69),
    YN('Alma says, "When you add 4 to any number the answer is always even." Is she correct?', false),
  ]],
  [4, 'Probability', () => [
    ch('You flip a coin. The chance of a tail is…', 'even chance', ['no chance', 'poor chance', 'certain']),
    ch('A jar has only red sweets. Taking a red sweet is…', 'certain', ['even chance', 'no chance']),
    ch('A jar has 9 red sweets and 1 blue sweet. Taking blue has…', 'poor chance', ['good chance', 'even chance', 'certain']),
  ]],
  [5, 'Multiplication, multiples and factors', () => [
    ch('Use 5, 6, 7 and 8 once each: ☐ × ☐ = ☐☐', '7 × 8 = 56', ['6 × 8 = 58', '5 × 7 = 68']),
    YN('Fatima says, "All multiples of 5 end in 5." Is she correct?', false, 'some end in 0'),
    num('Find the product of 800 and 4.', 3200), num('72 is the product of two consecutive numbers. What is the smaller one?', 8),
    num('16 × 2 × 5 = ☐', 160), num('6 × 2 × 15 = ☐', 180),
    T('Write all the factors of 16, separated by commas.', '1, 2, 4, 8, 16', { kind: 'list' }),
    num('79 × 8 = ☐', 632), num('428 × 9 = ☐', 3852), num('167 × 7 = ☐', 1169), num('Number machine × 5. IN 345. OUT = ☐', 1725),
  ]],
  [6, '2D shapes, tessellation and symmetry', () => [
    YN('Does a regular hexagon tessellate?', true), YN('Does a regular pentagon tessellate?', false),
    num('How many lines of symmetry does a regular octagon have?', 8, { visual: shape(8) }), num('How many lines of symmetry does a regular hexagon have?', 6, { visual: shape(6) }),
    num('How many triangles can you split a pentagon into, joining one corner to the others?', 3, { visual: shape(5) }),
  ]],
  [7, 'Fractions', () => [
    ch('Order 1/6, 1/4, 1/3, 1/5 starting with the smallest.', '1/6, 1/5, 1/4, 1/3', ['1/3, 1/4, 1/5, 1/6', '1/4, 1/3, 1/6, 1/5']),
    ch('For unit fractions, the larger the denominator, the ☐ the fraction.', 'smaller', ['larger']),
    num('1/4 of 100 = ☐', 25), num('1/3 of 90 = ☐', 30), num('1/2 of 30 = ☐', 15), num('1/8 of 48 = ☐', 6), num('1/3 of 48 = ☐', 16),
    ch('Jodi says, "I would rather have 1/2 of $30 than 1/3 of $60." Is that the bigger amount?', 'No — 1/3 of $60 is $20, more than $15', ['Yes — 1/2 is bigger than 1/3']),
    T('A garden has 6 equal parts. Beans are in 2 parts. What fraction is left to plant?', '4/6', { kind: 'frac', visual: bar(6, 2) }),
  ]],
  [8, 'Angles', () => [
    ch('An obtuse angle is…', 'bigger than a right angle but smaller than a straight line', ['smaller than a right angle', 'exactly a right angle']),
    ch('A 40° angle is…', 'acute', ['obtuse', 'right angle']), ch('A 130° angle is…', 'obtuse', ['acute', 'right angle']),
    ch('Which is the best estimate for a corner of a square?', '90°', ['45°', '180°', '30°']),
  ]],
  [9, 'Comparing, rounding and dividing', () => [
    num('Round 16,976 km to the nearest thousand.', 17000), num('Round 48,150 km to the nearest thousand.', 48000), num('Round 150,966 km to the nearest thousand.', 151000),
    ch('Which country has the shortest network? Japan 16,976 · Italy 16,787 · Brazil 32,622', 'Italy', ['Japan', 'Brazil']),
    ch('Divide each by 6. Which leaves a remainder of 1?', '43', ['23', '34', '54']),
    T('6160 < ☐ < 6170. Write all the even numbers it could be.', '6162, 6164, 6166, 6168', { kind: 'list' }),
    ch('Which is the odd one out?', '42 ÷ 6', ['72 ÷ 9', '24 ÷ 3', '40 ÷ 5', '64 ÷ 8']),
    num('Melons cost $2 each. How many can you buy for $23?', 11, { unit: 'melons' }),
  ]],
  [10, 'Collecting and recording data', () => [
    num('Biscuits per bag: 10, 9, 10, 10, 8, 11, 9, 9, 12, 10, 10, 10, 7, 10, 10. How many bags had 10?', 8),
    num('Same data. How many bags had more than 10 biscuits?', 2), num('How many bags had 9 biscuits?', 3),
  ]],
  [11, 'Fractions and percentages', () => [
    ch('Put 5/6, 3/4 and 2/3 in order, smallest first.', '2/3, 3/4, 5/6', ['5/6, 3/4, 2/3', '3/4, 2/3, 5/6']),
    ch('Which is the biggest fraction?', '1/3', ['1/5', '1/4', '1/6']),
    num('1/5 = ☐/10', 2), num('3/10 = ☐/20', 6),
    ch('Which is the odd one out?', '3/9', ['30/100', '3/10', '6/20']),
    num('15 out of 100 is the same as ☐ %', 15), num('48% go back in time, 50% go forward. What percentage stay the same?', 2, { unit: '%' }),
  ]],
  [12, '3D shapes and nets', () => [
    num('How many faces does a hexagonal prism have?', 8),
    ch('What are the faces of a pentagon-based pyramid?', '1 pentagon and 5 triangles', ['2 pentagons and 5 rectangles', '5 squares']),
    num('How many edges does a tetrahedron have?', 6), num('How many vertices does a tetrahedron have?', 4),
  ]],
  [13, 'Adding and subtracting', () => [
    num('Subtract 255 from 600.', 345), num('Maria baked 210 biscuits on Monday and 35 more on Tuesday. How many altogether?', 455),
    T('3/8 + ☐ = 15/8', '12/8', { kind: 'frac' }), T('3/8 − ☐ = 1/8', '2/8', { kind: 'frac' }),
    ch('Which is correct?', '1/5 + 2/5 = 3/5', ['1/5 + 2/5 = 3/10', '1/5 + 2/5 = 6/10']),
    T('Which card adds to 2/8 to make 9/8?', '7/8', { kind: 'frac' }),
  ]],
  [14, 'Area and perimeter', () => [
    num('Area of a 9 cm by 2 cm rectangle?', 18, { unit: 'cm²' }), num('Area of a 4 cm by 4 cm square?', 16, { unit: 'cm²' }), num('Area of a 6 cm by 3 cm rectangle?', 18, { unit: 'cm²' }),
    num('A 4 m by 3 m office joins a 6 m by 9 m hall. What is the total floor area?', 66, { unit: 'm²' }),
    num('A rectangle has an area of 10 cm² and is 5 cm long. What is its perimeter?', 14, { unit: 'cm' }),
  ]],
  [15, 'Special numbers', () => [
    num('What is the largest even number you can make with 5, 7, 6 and 3?', 7536),
    T('−7 > ☐ > −10. Which whole numbers could ☐ be?', '-8, -9', { kind: 'list' }),
    ch('Which of 24, 25, 26, 27 is a multiple of 3 (and not 2)?', '27', ['24', '25', '26']),
    ch('Which of 24, 25, 26, 27 is a multiple of 4?', '24', ['25', '26', '27']),
    YN('Heidi says, "All numbers have an even number of factors." Is she correct?', false, 'square numbers like 16 have an odd number'),
    { prompt: 'Pick all the numbers divisible by 50.', type: 'multi', kind: 'multi', choices: ['350', '305', '100', '60', '125', '700', '530'], answer: ['350', '100', '700'], show: '350, 100, 700' },
  ]],
  [16, 'Data display and interpretation', () => {
    const t = table(['Child', 'Badges'], [['Kevin', '12'], ['Todd', '21'], ['Tia', '18'], ['Raquel', '16']]);
    return [
      ch('Who collected the most badges?', 'Todd', ['Kevin', 'Tia', 'Raquel'], { visual: t }), num('How many badges did these four collect altogether?', 67, { visual: t }),
      num('How many more badges did Todd collect than Kevin?', 9, { visual: t }),
      T('Which numbers from 1 to 30 are odd AND multiples of 7?', '7, 21', { kind: 'list' }),
    ];
  }],
  [17, 'Multiplication and division', () => [
    YN('Peng estimates 399 × 6 to be 2400. Is this a good estimate?', true, '399 is close to 400'),
    num('Each tray holds 15 plants. Orla buys 7 trays. How many plants?', 105), T('Divide 93 by 6.', '15 r 3', { kind: 'rem' }), num('Find the product of 93 and 6.', 558),
    num('A number machine gives 21, 49, 70 and 84. What could it be multiplying by?', 7),
    num('"If I multiply my card by 5, the answer is 45." What is the card?', 9), num('"If I divide my card by 3, the answer is 5." What is the card?', 15),
  ]],
  [18, 'Position, direction and movement', () => [
    ch('In the coordinates (3, 1), what does the 3 tell you?', 'how far across (x-axis)', ['how far up (y-axis)']),
    ch('You face east and make a quarter turn clockwise. Which way do you face?', 'south', ['north', 'west']),
    ch('The point (2, 6) is reflected in a vertical mirror line at x = 4. Where is it now?', '(6, 6)', ['(2, 2)', '(4, 6)']),
  ]],
]);

// ---------- Stage 5 ----------
U(5, [
  [1, 'The number system', () => [
    num('What is the value of the digit 3 in 6703.46?', 3), num('What is the value of the digit 3 in 7021.83?', 0.03), num('What is the value of the digit 3 in 606 456.35?', 0.3),
    num('Write in digits: 100 000 + 3000 + 500 + 7 + 0.9', 103507.9),
    num('What number is ten times bigger than 0.03?', 0.3), num('What number is one hundred times smaller than 555?', 5.55),
    num('Round 16.5 cm to the nearest whole number.', 17), num('Round 10.4 m to the nearest whole number.', 10),
    num('What is one hundredth of 45?', 0.45), num('☐ ÷ 1000 = 20', 20000), num('543 × 1000 = ☐ × 10', 54300), num('100 × 10 = 10 000 ÷ ☐', 10),
    ch("Numbers 3.5, 0.35, 35, 0.53. Arun's is ten times smaller than Marcus's. Sofia's is ten times smaller than Arun's. What is Sofia's?", '0.35', ['3.5', '35', '0.53']),
  ]],
  [2, '2D shape and pattern', () => [
    num('How many lines of symmetry does an equilateral triangle have?', 3, { visual: shape(3) }),
    ch('Which types of triangle can tessellate?', 'all triangles', ['only equilateral', 'only right-angled', 'none']),
    ch('An isosceles triangle has…', 'two equal sides', ['three equal sides', 'no equal sides']),
    num('How many lines of symmetry does a square have?', 4, { visual: shape(4) }),
  ]],
  [3, 'Numbers and sequences', () => [
    ch('Which is a list of three square numbers?', '9, 16, 25', ['9, 10, 11', '9, 19, 29', '9, 99, 999']),
    T('First term 7, rule "add 6". Write the first six terms.', '7, 13, 19, 25, 31, 37', { kind: 'list' }),
    T('First term 2, rule "add 7". Write the first six terms.', '2, 9, 16, 23, 30, 37', { kind: 'list' }),
    T('1, ☐, ☐, ☐, 13 increases by equal amounts. Write the three missing numbers.', '4, 7, 10', { kind: 'list' }),
    YN('Zara counts in sevens from 1: 1, 8, 15, 22, … Will she say 77?', false, '77 − 1 = 76 is not a multiple of 7'),
    num('Marcus thinks of a prime number between 1 and 20. Add 1 and it is a multiple of 9. What is it?', 17),
  ]],
  [4, 'Averages', () => [
    num('What is the mode of these prices? $30, $19.99, $18.50, $25.45, $18.50', 18.5, { unit: '$' }),
    num('What is the median ribbon length? 5 m, 4 m, 4 m, 3 m, 2 m, 1 m, 2 m', 3, { unit: 'm' }),
    num('Mode of 101, 102, 103, 103, 104, 105, 106, 106, 106?', 106), num('Median of 101, 102, 103, 103, 104, 105, 106, 106, 106?', 104),
    num('Median of 3, 7, 4, 9, 6, 7, 5, 1, 2?', 5), num('Mode of $9, $7, $6, $5, $9?', 9), num('Median of $9, $7, $6, $5, $9?', 7),
    num('Group sizes: 3, 2, 4, 4, 1, 5, 4, 2, 2, 4, 1. What is the mode?', 4), num('Same groups. What is the median?', 3),
  ]],
  [5, 'Addition and subtraction', () => [
    num('The same number goes in both boxes: 0.4 + ☐ + ☐ = 1', 0.3),
    num('A sunflower is 3.9 m. Ten days later it is 5.1 m. How much did it grow?', 1.2, { unit: 'm' }),
    num('−7 + 2 = ☐', -5), num('4 − 8 = ☐', -4), num('−1 + 204 = ☐', 203),
    num('What is the sum of 65.98 and 32.75?', 98.73), num('What is the difference between 54.31 and 46.76?', 7.55),
  ]],
  [6, '3D shapes', () => [
    num('How many squares are in the net of an open cube (no lid)?', 5), num('How many faces does a cuboid have?', 6), num('How many edges does a cuboid have?', 12), num('How many vertices does a cuboid have?', 8),
  ]],
  [7, 'Fractions, decimals and percentages', () => [
    YN('Marcus says, "One-quarter of a number is 6, so the number is 6 × 4." Is he correct?', true, 'the number is 24'),
    T('Write 27/4 as a mixed number (like 2 1/3).', '6 3/4', { kind: 'text' }),
    num('3/10 as a percentage = ☐ %', 30), num('10% as a decimal = ☐', 0.1), num('0.2 as a percentage = ☐ %', 20), num('23/100 as a decimal = ☐', 0.23), num('25% as a decimal = ☐', 0.25),
    ch('Order from smallest: 3/4, 0.2, 1/4, 70%, 0.3', '0.2, 1/4, 0.3, 70%, 3/4', ['1/4, 0.2, 0.3, 3/4, 70%', '0.2, 0.3, 1/4, 70%, 3/4']),
  ]],
  [8, 'Probability', () => {
    const res = 'green green red red green green green green red green red red red green green green';
    return [
      num(`Marcus's simulation results (green = grows): ${res}. How many seeds does he have?`, 16),
      num('How many seeds grow (green)?', 10), num('How many seeds do not grow (red)?', 6),
      ch('1 seed in every 4 does not grow. The chance a seed grows is…', 'likely', ['unlikely', 'impossible', 'even chance']),
    ];
  }],
  [9, 'Adding and subtracting fractions', () => [
    T('3/4 + 1/8 = ☐', '7/8', { kind: 'frac' }), T('1/2 − 1/8 = ☐', '3/8', { kind: 'frac' }), T('1/8 + 1/4 = ☐', '3/8', { kind: 'frac' }), T('5/8 − 1/4 = ☐', '3/8', { kind: 'frac' }),
    T('1/4 − 1/12 = ☐', '1/6', { kind: 'frac' }), T('1/2 − 3/8 = ☐', '1/8', { kind: 'frac' }),
    T('2/3 of a garden is potatoes and 3/12 is onions. What fraction is carrots?', '1/12', { kind: 'frac' }),
  ]],
  [10, 'Angles', () => [
    num('The angles on a straight line add up to ☐ °', 180), num('On a straight line: 100° and a. What is a?', 80, { unit: '°' }),
    num('On a straight line: 50°, 30° and c. What is c?', 100, { unit: '°' }), num('On a straight line: 25°, 30°, 75° and d. What is d?', 50, { unit: '°' }),
    ch('An angle of 210° is…', 'reflex', ['obtuse', 'acute', 'right angle']), ch('An angle of 120° is…', 'obtuse', ['reflex', 'acute', 'right angle']),
  ]],
  [11, 'Multiplication and division', () => [
    num('408 × 7 = ☐', 2856), num('46 × 24 = ☐', 1104), num('504 ÷ 9 = ☐', 56),
    T('98 ÷ 5 with the remainder as a fraction (like 3 1/2)', '19 3/5', { kind: 'text' }), T('86 ÷ 3 with the remainder as a fraction', '28 2/3', { kind: 'text' }),
    ch('Which number is divisible by 8?', '62 848', ['51 466', '76 343', '97 631']),
    ch('Use the cards 0, 1, 3, 5 once each to make 450.', '15 × 30', ['45 × 10', '50 × 9', '13 × 50']),
  ]],
  [12, 'Data', () => {
    const t = table(['Insect', 'Beetle', 'Butterfly', 'Ladybird', 'Moth', 'Wasp'], [['Frequency', '20', '5', '3', '2', '10']]);
    return [
      num('What percentage of the insects were beetles?', 50, { unit: '%', visual: t }), num('How many insects were found altogether?', 40, { visual: t }),
      num('Parcels: 7 weigh 0–2 kg, 5 weigh 2–4 kg, 4 weigh 4–6 kg, 0 weigh 6–8 kg, 2 weigh 8–10 kg. How many parcels weigh less than 4 kg?', 12),
    ];
  }],
  [13, 'Ratio and proportion', () => [
    TF('Green paint uses 1 can of blue and 2 cans of yellow. The ratio of yellow to blue is 1 : 2.', false),
    TF('2/3 of the green paint is yellow.', true), TF('1/3 of the green paint is blue.', true),
    TF('Purple uses 3 red and 4 blue. The proportion of red is 4/7.', false), T('Purple uses 3 red and 4 blue. What proportion is red?', '3/7', { kind: 'frac' }),
  ]],
  [14, 'Area and perimeter', () => [
    num('A rectangle is 7 cm by 4 cm. What is its area?', 28, { unit: 'cm²' }), num('What is its perimeter?', 22, { unit: 'cm' }),
    ch('Which two rectangles have the same area but a different perimeter?', '6 × 2 and 4 × 3', ['6 × 2 and 6 × 3', '5 × 5 and 4 × 4']),
    num('An L-shape is a 12 m × 2 m rectangle joined to a 6 m × 3 m rectangle. What is its area?', 42, { unit: 'm²' }),
  ]],
  [15, 'Multiplying and dividing fractions and decimals', () => [
    T('1/6 × 5 = ☐', '5/6', { kind: 'frac' }), T('9 × 1/4 = ☐', '9/4', { kind: 'frac' }), num('1/7 × 7 = ☐', 1),
    T('1/6 ÷ 3 = ☐', '1/18', { kind: 'frac' }), T('1/8 ÷ 7 = ☐', '1/56', { kind: 'frac' }), T('1/5 ÷ 6 = ☐', '1/30', { kind: 'frac' }),
    num('3.7 × 3 = ☐', 11.1), num('2.8 × 5 = ☐', 14), num('52.1 × 9 = ☐', 468.9),
    T('Arun\'s unit fraction × 5 = 1/2, and × 10 = 1. What is it?', '1/10', { kind: 'frac' }),
  ]],
  [16, 'Time', () => {
    const t = table(['A', 'B', 'C', 'D', 'E', 'F', 'G'], [['07:22', '08:10', '08:47', '10:15', '11:45', '13:08', '15:21']]);
    return [
      num('How long does it take to get from stop A to stop B?', 48, { unit: 'minutes', visual: t }),
      num('How long from stop E to stop F, in minutes?', 83, { unit: 'minutes', visual: t }),
      ch('Which part of the journey takes 1.5 hours?', 'D to E', ['C to D', 'F to G', 'B to C'], { visual: t }),
    ];
  }],
  [17, 'Calculation laws and order of operations', () => [
    num('6 × 5 × 9 × 2 = ☐', 540), num('19 × 4 = ☐', 76),
    num('16 + 8 ÷ 4 = ☐', 18), num('16 − 3 × 2 = ☐', 10), num('8 × 7 − 2 = ☐', 54), num('☐ × 7 = 140', 20), num('24 × 7 = ☐', 168),
  ]],
  [18, 'Position and direction', () => [
    T('(3, 4), (3, 7) and (6, 7) are three corners of a square. What is the fourth? (like (1,2))', '(6,4)', { kind: 'coord' }),
    ch('Order by distance from the y-axis, closest first: (4, 0), (2, 1), (3, 3), (0, 5)', '(0, 5), (2, 1), (3, 3), (4, 0)', ['(4, 0), (3, 3), (2, 1), (0, 5)', '(2, 1), (0, 5), (3, 3), (4, 0)']),
    T('(2, 3) is translated 3 squares right and 2 squares up. Where is it now?', '(5,5)', { kind: 'coord' }),
  ]],
]);
window.MathBank.unitsLoaded = true;
})();
