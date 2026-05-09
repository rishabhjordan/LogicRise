export type PuzzleCategory = 'patterns' | 'deduction' | 'grids' | 'daily';

export interface Puzzle {
  id: string;
  category: PuzzleCategory;
  level: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const puzzles: Puzzle[] = [
  // --- LOGICAL DEDUCTION ---
  {
    id: "d1",
    category: "deduction",
    level: 2,
    question: "Three servers (A, B, C) are running. If Server A is down, Server B must be running. If Server C is running, Server A is also running. Server B is currently down. Is Server C running?",
    options: [
      "Yes, it is running",
      "No, it is not running",
      "Not enough information to determine",
      "Both are down"
    ],
    correctAnswer: 2,
    explanation: "1. 'If A down -> B running'. B is down, so A must be running (Modus Tollens).\n2. 'If C running -> A running'. Since A is running, the condition is met, but it doesn't force C to be running (A can run without C).\n3. Therefore, we do not have enough information to determine the state of Server C."
  },
  {
    id: "d2",
    category: "deduction",
    level: 3,
    question: "You have three boxes. One contains only apples, one contains only oranges, and one contains both apples and oranges. All three boxes are labeled incorrectly. You may pull exactly one fruit from one box to look at it. Which box should you pull from to correctly label all three boxes?",
    options: [
      "The box labeled 'Apples'",
      "The box labeled 'Oranges'",
      "The box labeled 'Apples and Oranges'",
      "It is impossible to know with only one fruit"
    ],
    correctAnswer: 2,
    explanation: "You must pick from the box labeled 'Apples and Oranges'. Since all labels are wrong, this box must contain ONLY apples or ONLY oranges. If you pull an apple, you know this is the 'Apples' box. That leaves the boxes labeled 'Oranges' and 'Apples'. The one labeled 'Oranges' cannot be Oranges (since all labels are wrong) and cannot be Apples (you already found it), so it must be 'Apples and Oranges'. The last box is 'Oranges'."
  },
  {
    id: "d3",
    category: "deduction",
    level: 4,
    question: "An island is inhabited by 'Knights' who always tell the truth, and 'Knaves' who always lie. You meet two inhabitants, A and B. A says: 'We are both knaves.' What are A and B?",
    options: [
      "A is a Knight, B is a Knave",
      "A is a Knave, B is a Knight",
      "Both are Knights",
      "Both are Knaves"
    ],
    correctAnswer: 1,
    explanation: "If A were a Knight, his statement 'We are both knaves' would have to be true, which is a contradiction since a Knight isn't a Knave. Therefore, A must be a Knave, making his statement a lie. Since the statement 'both are knaves' is a lie, and we know A is a Knave, B must be a Knight."
  },
  {
    id: "d4",
    category: "deduction",
    level: 1,
    question: "If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
    options: [
      "100 minutes",
      "50 minutes",
      "5 minutes",
      "1 minute"
    ],
    correctAnswer: 2,
    explanation: "If 5 machines take 5 minutes to make 5 widgets, it means 1 machine takes 5 minutes to make 1 widget. Therefore, 100 machines working simultaneously will take exactly 5 minutes to make 100 widgets."
  },
  {
    id: "d5",
    category: "deduction",
    level: 4,
    question: "In a race, you pass the person in 2nd place. What place are you in?",
    options: [
      "1st place",
      "2nd place",
      "3rd place",
      "Last place"
    ],
    correctAnswer: 1,
    explanation: "If you pass the person in 2nd place, you take their position. Therefore, you are now in 2nd place."
  },
  {
    id: "d6",
    category: "deduction",
    level: 5,
    question: "A man is looking at a photograph. Someone asks him who it is. He replies: 'Brothers and sisters, I have none. But that man's father is my father's son.' Who is in the photograph?",
    options: [
      "The man himself",
      "The man's son",
      "The man's father",
      "The man's grandfather"
    ],
    correctAnswer: 1,
    explanation: "Since he has no brothers or sisters, 'my father's son' must be himself. Substitute 'my father's son' with 'me' in the sentence: 'That man's father is me.' Therefore, the man in the photograph is his son."
  },
  {
    id: "d7",
    category: "deduction",
    level: 3,
    question: "All Bloops are Razzies. All Razzies are Lazzies. All Lazzies are definitely not Pazzies. Are any Bloops Pazzies?",
    options: [
      "Yes",
      "No",
      "Not enough information to determine",
      "Some might be"
    ],
    correctAnswer: 1,
    explanation: "Syallogistic reasoning. Bloops ∈ Razzies. Razzies ∈ Lazzies. Lazzies ∩ Pazzies = ∅. Since Bloops are a subset of Lazzies, and no Lazzies are Pazzies, no Bloops are Pazzies."
  },
  {
    id: "d8",
    category: "deduction",
    level: 4,
    question: "A murderer is condemned to death. He has to choose between three rooms to die in. Room 1 is full of raging fires. Room 2 is full of assassins with loaded guns. Room 3 is full of lions that haven't eaten in 3 years. Which room is the safest?",
    options: [
      "Room 1",
      "Room 2",
      "Room 3",
      "None of them"
    ],
    correctAnswer: 2,
    explanation: "Room 3. Lions that haven't eaten in 3 years are dead."
  },
  {
    id: "d9",
    category: "deduction",
    level: 2,
    question: "David’s parents have three sons: Snap, Crackle, and what’s the name of the third son?",
    options: [
      "Pop",
      "David",
      "John",
      "Peter"
    ],
    correctAnswer: 1,
    explanation: "David's parents have three sons. If two are named Snap and Crackle, the third must be David himself."
  },
  {
    id: "d10",
    category: "deduction",
    level: 5,
    question: "Four people need to cross a rickety bridge at night. They have one flashlight. The bridge only holds two people at a time. Person A takes 1 minute to cross, Person B takes 2 minutes, Person C takes 5 minutes, and Person D takes 10 minutes. When two people cross, they must move at the slower person's pace. What is the minimum time for all of them to cross?",
    options: [
      "19 minutes",
      "17 minutes",
      "21 minutes",
      "15 minutes"
    ],
    correctAnswer: 1,
    explanation: "A and B cross (2 mins). A returns with the flashlight (1 min). C and D cross (10 mins). B returns with the flashlight (2 mins). A and B cross (2 mins). Total: 2 + 1 + 10 + 2 + 2 = 17 mins."
  },
  {
    id: "d11",
    category: "deduction",
    level: 3,
    question: "If there are 3 apples and you take away 2, how many apples do you have?",
    options: [
      "1",
      "2",
      "3",
      "0"
    ],
    correctAnswer: 1,
    explanation: "If you take away 2 apples, then you have those 2 apples in your hand."
  },
  {
    id: "d12",
    category: "deduction",
    level: 2,
    question: "A doctor gives you three pills and tells you to take one every half hour. How long will the pills last?",
    options: [
      "1.5 hours",
      "1 hour",
      "2 hours",
      "3 hours"
    ],
    correctAnswer: 1,
    explanation: "You take the 1st pill immediately (Start: 0 min). You take the 2nd pill at 30 minutes. You take the 3rd pill at 60 minutes (1 hour). So they last exactly 1 hour."
  },
  {
    id: "d13",
    category: "deduction",
    level: 4,
    question: "Mary's father has five daughters: Nana, Nene, Nini, Nono, and what is the name of the fifth daughter?",
    options: [
      "Nunu",
      "Nina",
      "Mary",
      "Nanny"
    ],
    correctAnswer: 2,
    explanation: "The prompt states it's 'Mary's father'. Thus, Mary is one of the daughters."
  },
  {
    id: "d14",
    category: "deduction",
    level: 5,
    question: "A spy is attempting to enter a secret base. He watches someone approach the guard at the gate. The guard says 'Twelve'. The person says 'Six' and is let in. Another person approaches. The guard says 'Six'. The person says 'Three' and is let in. The spy approaches. The guard says 'Ten'. What should the spy say?",
    options: [
      "Five",
      "Three",
      "Ten",
      "Four"
    ],
    correctAnswer: 1,
    explanation: "The pattern is not half the number, but the number of letters in the word the guard says. 'Twelve' has 6 letters. 'Six' has 3 letters. 'Ten' has 3 letters. So the answer is Three."
  },

  // --- PATTERN RECOGNITION ---
  {
    id: "p1",
    category: "patterns",
    level: 1,
    question: "Identify the next number in the sequence: 2, 6, 12, 20, 30, ?",
    options: [
      "40",
      "42",
      "44",
      "46"
    ],
    correctAnswer: 1,
    explanation: "The differences between consecutive numbers are increasing by 2 each time: 6-2=4, 12-6=6, 20-12=8, 30-20=10. The next difference should be 12. 30 + 12 = 42. Alternatively, they are multiplying consecutive integers: 1x2, 2x3, 3x4, 4x5, 5x6. Next is 6x7 = 42."
  },
  {
    id: "p2",
    category: "patterns",
    level: 3,
    question: "What is the next letter in the following sequence? O, T, T, F, F, S, S, E, ?",
    options: [
      "E",
      "N",
      "O",
      "T"
    ],
    correctAnswer: 1,
    explanation: "These are the first letters of the numbers in English: One, Two, Three, Four, Five, Six, Seven, Eight. The next number is Nine, so the letter is N."
  },
  {
    id: "p3",
    category: "patterns",
    level: 5,
    question: "What is the next term in the sequence? 1, 11, 21, 1211, 111221, ?",
    options: [
      "312211",
      "12112211",
      "1112221",
      "311211"
    ],
    correctAnswer: 0,
    explanation: "This is the 'Look-and-Say' sequence. To get the next term, describe the previous term. \n'1' is 'one 1' -> 11. \n'11' is 'two 1s' -> 21. \n'21' is 'one 2, one 1' -> 1211. \n'1211' is 'one 1, one 2, two 1s' -> 111221. \n'111221' is 'three 1s, two 2s, one 1' -> 312211."
  },
  {
    id: "p4",
    category: "patterns",
    level: 2,
    question: "What comes next in the sequence? J, F, M, A, M, J, ?",
    options: [
      "A",
      "J",
      "S",
      "F"
    ],
    correctAnswer: 1,
    explanation: "These are the first letters of the months of the year: January, February, March, April, May, June. The next month is July, so the letter is J."
  },
  {
    id: "p5",
    category: "patterns",
    level: 2,
    question: "Which number logically follows this series? 8, 16, 64, 512, ?",
    options: [
      "4096",
      "8192",
      "2048",
      "1024"
    ],
    correctAnswer: 1,
    explanation: "Each number is multiplied by the powers of 2. 8 * 2 = 16. 16 * 4 = 64. 64 * 8 = 512. The next multiplier is 16. 512 * 16 = 8192."
  },
  {
    id: "p6",
    category: "patterns",
    level: 3,
    question: "What is the next number? 1, 4, 9, 16, 25, ?",
    options: [
      "32",
      "36",
      "42",
      "49"
    ],
    correctAnswer: 1,
    explanation: "This is the sequence of perfect squares: 1², 2², 3², 4², 5². The next number is 6² = 36."
  },
  {
    id: "p7",
    category: "patterns",
    level: 4,
    question: "What comes next? 2, 3, 5, 7, 11, 13, 17, ?",
    options: [
      "18",
      "19",
      "21",
      "23"
    ],
    correctAnswer: 1,
    explanation: "This is the sequence of prime numbers. The next prime number after 17 is 19."
  },
  {
    id: "p8",
    category: "patterns",
    level: 4,
    question: "Identify the pattern for the next letter: B, E, H, K, N, ?",
    options: [
      "P",
      "Q",
      "O",
      "R"
    ],
    correctAnswer: 1,
    explanation: "The sequence skips two letters each time. B (C, D) E (F, G) H (I, J) K (L, M) N (O, P) Q. Hence, Q."
  },
  {
    id: "p9",
    category: "patterns",
    level: 3,
    question: "Which number logically follows? A1, C3, F6, J10, ?",
    options: [
      "N14",
      "O15",
      "M13",
      "P16"
    ],
    correctAnswer: 1,
    explanation: "The letters move forward by 2, 3, 4, then 5 (A+2=C, C+3=F, F+4=J, J+5=O). The numbers are the alphabetical positions of those letters (A=1, C=3, F=6, J=10, O=15). Therefore, O15."
  },
  {
    id: "p10",
    category: "patterns",
    level: 5,
    question: "What comes next? S, M, H, D, W, ?",
    options: [
      "D",
      "A",
      "M",
      "Y"
    ],
    correctAnswer: 2,
    explanation: "These represent units of time in increasing duration: Second, Minute, Hour, Day, Week, Month (or Year). Month comes next, so M."
  },
  {
    id: "p11",
    category: "patterns",
    level: 4,
    question: "Look at this series: 36, 34, 30, 28, 24, ... What number should come next?",
    options: [
      "22",
      "20",
      "23",
      "26"
    ],
    correctAnswer: 0,
    explanation: "This is an alternating subtraction series. First, subtract 2, then subtract 4, then subtract 2, and so on. 24 - 2 = 22."
  },
  {
    id: "p12",
    category: "patterns",
    level: 3,
    question: "Look at this series: 21, 9, 21, 11, 21, 13, 21, ... What number should come next?",
    options: [
      "14",
      "15",
      "21",
      "23"
    ],
    correctAnswer: 1,
    explanation: "In this alternating repetition series, the number 21 is interpolated every other number into an otherwise simple addition series that increases by 2. 9, 11, 13, 15."
  },
  {
    id: "p13",
    category: "patterns",
    level: 2,
    question: "What is the missing letter? U, O, I, E, ?",
    options: [
      "A",
      "C",
      "B",
      "F"
    ],
    correctAnswer: 0,
    explanation: "These are the vowels in reverse alphabetical order."
  },

  // --- LOGIC GRIDS / MATHEMATICAL LOGIC ---
  {
    id: "g1",
    category: "grids",
    level: 4,
    question: "A snail is at the bottom of a 30-foot well. Each day it climbs up 3 feet, but at night it slips back 2 feet. How many days will it take for the snail to reach the top?",
    options: [
      "30 days",
      "29 days",
      "28 days",
      "27 days"
    ],
    correctAnswer: 2,
    explanation: "The snail net gains 1 foot per day. On the 27th day, it is at 27 feet. On the 28th day, it climbs exactly 3 feet, reaching 30 feet to escape the well before the night begins to slip back."
  },
  {
    id: "g2",
    category: "grids",
    level: 5,
    question: "You have two pieces of unevenly burning rope and a lighter. Each rope takes exactly 60 minutes to burn completely. How can you measure exactly 45 minutes?",
    options: [
      "Fold one rope in half and burn it, then do the same to a quarter of the second.",
      "Light both ends of Rope 1 and one end of Rope 2. When Rope 1 finishes, light the other end of Rope 2.",
      "Light one rope, wait 15 minutes by slicing the second rope, then put it out.",
      "It is mathematically impossible due to the uneven burning rates."
    ],
    correctAnswer: 1,
    explanation: "Since the ropes burn unevenly, folding doesn't guarantee time. Instead, light both ends of Rope 1 and one end of Rope 2 simultaneously. Rope 1 will entirely burn in exactly 30 minutes. At the 30-minute mark, Rope 2 still has 30 minutes left to burn. Light the other end of Rope 2 immediately. It will burn out from both sides in exactly 15 minutes. 30 + 15 = 45 minutes total."
  },
  {
    id: "g3",
    category: "grids",
    level: 4,
    question: "There are 8 identical-looking balls. 7 weigh exactly the same, but 1 is slightly heavier. You have a balance scale. What is the minimum number of uses required to guarantee finding the heavy ball?",
    options: [
      "2",
      "3",
      "4",
      "1"
    ],
    correctAnswer: 0,
    explanation: "Group the balls into groups of 3, 3, and 2. \nWeighing 1: Compare 3 against 3. \n- If they balance, the heavier ball is in the remaining 2. (Weigh those 2 to find it - 2 weighings total).\n- If one group of 3 is heavier, it's in that group. \nWeighing 2: Then take two balls from that heavy group of 3 and weigh them against each other. If one is heavier, it's the target. If they balance, the 3rd ball you left out is the target. Always solvable in 2 weighings."
  },
  {
    id: "g4",
    category: "grids",
    level: 3,
    question: "The day before yesterday I was 21, and next year I will be 24. When is my birthday?",
    options: [
      "December 31",
      "January 1",
      "February 29",
      "December 1"
    ],
    correctAnswer: 0,
    explanation: "Your birthday is December 31, and today is January 1. \nThe day before yesterday (December 30), you were 21. \nYesterday (December 31, your birthday), you turned 22. \nSince today is the new year (Jan 1), later this year, you will turn 23. \nNext year, you will turn 24."
  },
  {
    id: "g5",
    category: "grids",
    level: 2,
    question: "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?",
    options: [
      "$0.10",
      "$0.05",
      "$0.50",
      "$1.00"
    ],
    correctAnswer: 1,
    explanation: "If the ball costs $0.05, the bat costs $1.00 more, which is $1.05. Their total cost is $0.05 + $1.05 = $1.10. Answering $0.10 is a common intuitive mistake."
  },
  {
    id: "g6",
    category: "grids",
    level: 4,
    question: "Two fathers and two sons go fishing. Each catches exactly one fish. However, they only catch three fish in total. How is this possible?",
    options: [
      "One fish was thrown back.",
      "They are a grandfather, father, and son.",
      "One father didn't catch anything.",
      "It is a riddle with no logical answer."
    ],
    correctAnswer: 1,
    explanation: "The group consists of three people: a grandfather, a father (who is the grandfather's son), and a son (who is the father's son). So there are two fathers and two sons present."
  },
  {
    id: "g7",
    category: "grids",
    level: 5,
    question: "Three people check into a hotel room that costs $30. They each pay $10. Later, the manager realizes the room only costs $25, and gives the bellboy $5 to return. The bellboy keeps $2 and gives each person $1 back. Now, each person paid $9 (total $27), plus the bellboy's $2 equals $29. Where did the missing dollar go?",
    options: [
      "The manager stole it.",
      "The math in the question is deliberately misleading.",
      "The bellboy took $3 actually.",
      "It's a rounding error."
    ],
    correctAnswer: 1,
    explanation: "The math adds the wrong things together. They paid $27 total ($9 x 3). That $27 includes the $25 for the room and the $2 the bellboy kept. There is no missing dollar; you shouldn't add the bellboy's total to their paid amount, it's already included."
  },
  {
    id: "g8",
    category: "grids",
    level: 3,
    question: "If it takes 8 men 10 hours to build a wall, how long would it take 4 men to build it?",
    options: [
      "20 hours",
      "5 hours",
      "10 hours",
      "15 hours"
    ],
    correctAnswer: 0,
    explanation: "The total amount of work is 8 men * 10 hours = 80 man-hours. If you only have 4 men, it will take them 80 / 4 = 20 hours."
  },
  {
    id: "g9",
    category: "grids",
    level: 5,
    question: "You have two hourglasses: a 7-minute one and a 11-minute one. How can you accurately measure exactly 15 minutes?",
    options: [
      "Start both. When 7 runs out, flip it. When 11 runs out, 15 mins has passed.",
      "Start both. When 7 runs out, flip it. When 11 runs out, flip 7 again. It has 4 mins left. 11 + 4 = 15.",
      "Flip the 11. Run out, then flip half the 7.",
      "It is impossible, wait for a watch."
    ],
    correctAnswer: 1,
    explanation: "Start both the 7-minute and 11-minute hourglasses. When the 7-minute one runs out, flip it immediately (7 mins elapsed). When the 11-minute one runs out (11 mins elapsed), the 7-minute one has been running for 4 minutes, meaning the bottom has 4 minutes of sand. Flip the 7-minute one immediately. Those 4 minutes of sand run out, making it exactly 11 + 4 = 15 minutes."
  },
  {
    id: "g10",
    category: "grids",
    level: 4,
    question: "Lily is a lilypad in a pond. Every day, she doubles in size. If it takes 48 days for the lilypad to cover the entire pond, how many days does it take to cover half the pond?",
    options: [
      "24 days",
      "47 days",
      "48 days",
      "12 days"
    ],
    correctAnswer: 1,
    explanation: "Since the lilypad doubles in size every day, the pond was half-covered the day before it was fully covered. Therefore, it takes 47 days."
  }
];

// Helper to get random puzzles of a category
export function getPuzzlesByCategory(category: PuzzleCategory | 'all', count: number = 10): Puzzle[] {
  let filtered = category === 'all' 
    ? [...puzzles] 
    : puzzles.filter(p => p.category === category);
    
  // Shuffle randomly
  for (let i = filtered.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
  }
  
  return filtered.slice(0, count);
}
