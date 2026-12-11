const QUESTIONS = [
  // ROUND 1: CIPHER & CODEBREAKER (Q1 - Q8)
  {
    num: 1,
    round: 1,
    roundLabel: "ROUND 1 - CIPHER & CODEBREAKER",
    accent: "#00e5ff",
    text: "Q1. Decrypt 'DZCFS' (Each letter was shifted by +1 in the alphabet):",
    options: ["EADGT", "CYBER", "REBYC", "BXADQ"],
    answer: 1
  },
  {
    num: 2,
    round: 1,
    roundLabel: "ROUND 1 - CIPHER & CODEBREAKER",
    accent: "#00e5ff",
    text: "Q2. Crack the A=1, B=2...Z=26 numeric code: 19-8-1-4-15-23",
    options: ["MATRIX", "SHADOW", "CODE", "PRISM"],
    answer: 1
  },
  {
    num: 3,
    round: 1,
    roundLabel: "ROUND 1 - CIPHER & CODEBREAKER",
    accent: "#00e5ff",
    text: "Q3. Decrypt 'VSDUN' (Each letter was shifted by +3 in the alphabet):",
    options: ["KRAPS", "TQBSL", "SPARK", "ROZQJ"],
    answer: 2
  },
  {
    num: 4,
    round: 1,
    roundLabel: "ROUND 1 - CIPHER & CODEBREAKER",
    accent: "#00e5ff",
    text: "Q4. Crack the A=1, B=2...Z=26 numeric code: 3-15-4-5",
    options: ["PIXEL", "CODE", "SHADOW", "NEON"],
    answer: 1
  },
  {
    num: 5,
    round: 1,
    roundLabel: "ROUND 1 - CIPHER & CODEBREAKER",
    accent: "#00e5ff",
    text: "Q5. Decrypt 'EQFG' (Each letter was shifted by +2 in the alphabet):",
    options: ["BNCD", "CODE", "EDOC", "DPEF"],
    answer: 1
  },
  {
    num: 6,
    round: 1,
    roundLabel: "ROUND 1 - CIPHER & CODEBREAKER",
    accent: "#00e5ff",
    text: "Q6. Crack the A=1, B=2...Z=26 numeric code: 16-18-9-19-13",
    options: ["BRAIN", "LASER", "PIXEL", "PRISM"],
    answer: 3
  },
  {
    num: 7,
    round: 1,
    roundLabel: "ROUND 1 - CIPHER & CODEBREAKER",
    accent: "#00e5ff",
    text: "Q7. Decrypt 'YDXOW' (Each letter was shifted by +3 in the alphabet):",
    options: ["WBVMU", "TLUAV", "UZTKS", "VAULT"],
    answer: 3
  },
  {
    num: 8,
    round: 1,
    roundLabel: "ROUND 1 - CIPHER & CODEBREAKER",
    accent: "#00e5ff",
    text: "Q8. Crack the A=1, B=2...Z=26 numeric code: 12-1-19-5-18",
    options: ["SPARK", "PIXEL", "LASER", "ORBIT"],
    answer: 2
  },

  // ROUND 2: NUMBER LOGIC (Q9 - Q16)
  {
    num: 9,
    round: 2,
    roundLabel: "ROUND 2 - NUMBER LOGIC",
    accent: "#a855f7",
    text: "Q9. Find the hidden rule and complete: 3, 6, 12, 24, ___",
    options: ["47", "49", "45", "48"],
    answer: 3
  },
  {
    num: 10,
    round: 2,
    roundLabel: "ROUND 2 - NUMBER LOGIC",
    accent: "#a855f7",
    text: "Q10. Find the hidden rule and complete: 5, 7, 13, 23, ___",
    options: ["40", "37", "34", "39"],
    answer: 1
  },
  {
    num: 11,
    round: 2,
    roundLabel: "ROUND 2 - NUMBER LOGIC",
    accent: "#a855f7",
    text: "Q11. Find the hidden rule and complete: 7, 8, 15, 23, 38, ___",
    options: ["68", "59", "62", "61"],
    answer: 3
  },
  {
    num: 12,
    round: 2,
    roundLabel: "ROUND 2 - NUMBER LOGIC",
    accent: "#a855f7",
    text: "Q12. Find the hidden rule and complete: 23, 29, 26, 32, ___",
    options: ["38", "29", "30", "36"],
    answer: 1
  },
  {
    num: 13,
    round: 2,
    roundLabel: "ROUND 2 - NUMBER LOGIC",
    accent: "#a855f7",
    text: "Q13. Find the hidden rule and complete: 6, 18, 54, 162, ___",
    options: ["481", "486", "487", "488"],
    answer: 1
  },
  {
    num: 14,
    round: 2,
    roundLabel: "ROUND 2 - NUMBER LOGIC",
    accent: "#a855f7",
    text: "Q14. Find the hidden rule and complete: 11, 13, 19, 29, ___",
    options: ["43", "55", "45", "38"],
    answer: 0
  },
  {
    num: 15,
    round: 2,
    roundLabel: "ROUND 2 - NUMBER LOGIC",
    accent: "#a855f7",
    text: "Q15. Find the hidden rule and complete: 3, 8, 11, 19, 30, ___",
    options: ["56", "52", "50", "49"],
    answer: 3
  },
  {
    num: 16,
    round: 2,
    roundLabel: "ROUND 2 - NUMBER LOGIC",
    accent: "#a855f7",
    text: "Q16. Find the hidden rule and complete: 8, 14, 12, 18, ___",
    options: ["18", "23", "11", "16"],
    answer: 3
  },

  // ROUND 3: PATTERN & MATRIX (Q17 - Q24)
  {
    num: 17,
    round: 3,
    roundLabel: "ROUND 3 - PATTERN & MATRIX",
    accent: "#f59e0b",
    text: "Q17. Apply '90 deg Counter-Clockwise' to [W | N] / [Z | X]:",
    options: ["[N | W] / [X | Z]", "[X | Z] / [N | W]", "[Z | W] / [X | N]", "[N | X] / [W | Z]"],
    answer: 3
  },
  {
    num: 18,
    round: 3,
    roundLabel: "ROUND 3 - PATTERN & MATRIX",
    accent: "#f59e0b",
    text: "Q18. Apply '180 deg Flip' to [3 | X] / [E | Z]:",
    options: ["[E | 3] / [Z | X]", "[Z | E] / [X | 3]", "[E | Z] / [3 | X]", "[X | Z] / [3 | E]"],
    answer: 1
  },
  {
    num: 19,
    round: 3,
    roundLabel: "ROUND 3 - PATTERN & MATRIX",
    accent: "#f59e0b",
    text: "Q19. Apply 'Horizontal Mirror' to [X | 1] / [3 | W]:",
    options: ["[3 | X] / [W | 1]", "[1 | X] / [W | 3]", "[3 | W] / [X | 1]", "[W | 3] / [1 | X]"],
    answer: 1
  },
  {
    num: 20,
    round: 3,
    roundLabel: "ROUND 3 - PATTERN & MATRIX",
    accent: "#f59e0b",
    text: "Q20. Apply '90 deg Clockwise' to [W | 4] / [K | 1]:",
    options: ["[1 | K] / [4 | W]", "[4 | W] / [1 | K]", "[4 | 1] / [W | K]", "[K | W] / [1 | 4]"],
    answer: 3
  },
  {
    num: 21,
    round: 3,
    roundLabel: "ROUND 3 - PATTERN & MATRIX",
    accent: "#f59e0b",
    text: "Q21. Apply '90 deg Counter-Clockwise' to [1 | 4] / [X | K]:",
    options: ["[4 | 1] / [K | X]", "[K | X] / [4 | 1]", "[X | 1] / [K | 4]", "[4 | K] / [1 | X]"],
    answer: 3
  },
  {
    num: 22,
    round: 3,
    roundLabel: "ROUND 3 - PATTERN & MATRIX",
    accent: "#f59e0b",
    text: "Q22. Apply '90 deg Counter-Clockwise' to [K | 3] / [E | W]:",
    options: ["[E | K] / [W | 3]", "[W | E] / [3 | K]", "[3 | K] / [W | E]", "[3 | W] / [K | E]"],
    answer: 3
  },
  {
    num: 23,
    round: 3,
    roundLabel: "ROUND 3 - PATTERN & MATRIX",
    accent: "#f59e0b",
    text: "Q23. Apply 'Horizontal Mirror' to [Z | 4] / [Y | S]:",
    options: ["[S | Y] / [4 | Z]", "[Y | Z] / [S | 4]", "[4 | Z] / [S | Y]", "[Y | S] / [Z | 4]"],
    answer: 2
  },
  {
    num: 24,
    round: 3,
    roundLabel: "ROUND 3 - PATTERN & MATRIX",
    accent: "#f59e0b",
    text: "Q24. Apply '90 deg Counter-Clockwise' to [X | N] / [K | Y]:",
    options: ["[Y | K] / [N | X]", "[K | X] / [Y | N]", "[N | X] / [Y | K]", "[N | Y] / [X | K]"],
    answer: 3
  },

  // ROUND 4: WORD ANAGRAMS (Q25 - Q32)
  {
    num: 25,
    round: 4,
    roundLabel: "ROUND 4 - WORD ANAGRAMS",
    accent: "#10b981",
    text: "Q25. Unscramble 'NLEGA' (Clue: Measured in degrees between two lines):",
    options: ["LANGE", "ANGLE", "GENAL", "GLEAN"],
    answer: 1
  },
  {
    num: 26,
    round: 4,
    roundLabel: "ROUND 4 - WORD ANAGRAMS",
    accent: "#10b981",
    text: "Q26. Unscramble 'ARNIYB' (Clue: Exceptionally clever or smart):",
    options: ["INBRAY", "RAINBY", "BRAINY", "BARINY"],
    answer: 2
  },
  {
    num: 27,
    round: 4,
    roundLabel: "ROUND 4 - WORD ANAGRAMS",
    accent: "#10b981",
    text: "Q27. Unscramble 'EPSAR' (Clue: A long, pointed throwing weapon):",
    options: ["REAPS", "PEARS", "PARSE", "SPEAR"],
    answer: 3
  },
  {
    num: 28,
    round: 4,
    roundLabel: "ROUND 4 - WORD ANAGRAMS",
    accent: "#10b981",
    text: "Q28. Unscramble 'ITLSEN' (Clue: Completely without sound):",
    options: ["ENLIST", "INLETS", "SILENT", "TINSEL"],
    answer: 2
  },
  {
    num: 29,
    round: 4,
    roundLabel: "ROUND 4 - WORD ANAGRAMS",
    accent: "#10b981",
    text: "Q29. Unscramble 'BIRYNA' (Clue: Exceptionally clever or smart):",
    options: ["RAINBY", "BRAINY", "INBRAY", "BARINY"],
    answer: 1
  },
  {
    num: 30,
    round: 4,
    roundLabel: "ROUND 4 - WORD ANAGRAMS",
    accent: "#10b981",
    text: "Q30. Unscramble 'RUCESE' (Clue: Locked down and protected):",
    options: ["CUREES", "SECURE", "RECUSE", "SUCERE"],
    answer: 1
  },
  {
    num: 31,
    round: 4,
    roundLabel: "ROUND 4 - WORD ANAGRAMS",
    accent: "#10b981",
    text: "Q31. Unscramble 'ERMTSA' (Clue: A small, flowing river):",
    options: ["MATERS", "STREAM", "ARMEST", "TAMERS"],
    answer: 1
  },
  {
    num: 32,
    round: 4,
    roundLabel: "ROUND 4 - WORD ANAGRAMS",
    accent: "#10b981",
    text: "Q32. Unscramble 'SERAP' (Clue: A long, pointed throwing weapon):",
    options: ["PEARS", "SPEAR", "PARSE", "REAPS"],
    answer: 1
  },

  // ROUND 5: LATERAL RIDDLES (Q33 - Q40)
  {
    num: 33,
    round: 5,
    roundLabel: "ROUND 5 - LATERAL RIDDLES",
    accent: "#ff2a85",
    text: "Q33. Two fathers and two sons go fishing. Each catches one fish, yet only three fish are caught. How?",
    options: ["Two shared a fish", "One fish escaped", "There are only 3 people (grandfather, father, son)", "One didn't count"],
    answer: 2
  },
  {
    num: 34,
    round: 5,
    roundLabel: "ROUND 5 - LATERAL RIDDLES",
    accent: "#ff2a85",
    text: "Q34. What can run but never walks, has a mouth but never talks, has a head but never weeps?",
    options: ["A river", "A rumor", "A clock", "A faucet"],
    answer: 0
  },
  {
    num: 35,
    round: 5,
    roundLabel: "ROUND 5 - LATERAL RIDDLES",
    accent: "#ff2a85",
    text: "Q35. The person who makes it has no need of it; the person who buys it has no use for it. What is it?",
    options: ["A coffin", "Medicine", "A gift card", "A trap"],
    answer: 0
  },
  {
    num: 36,
    round: 5,
    roundLabel: "ROUND 5 - LATERAL RIDDLES",
    accent: "#ff2a85",
    text: "Q36. What disappears as soon as you say its name?",
    options: ["A secret", "Silence", "A whisper", "A shadow"],
    answer: 1
  },
  {
    num: 37,
    round: 5,
    roundLabel: "ROUND 5 - LATERAL RIDDLES",
    accent: "#ff2a85",
    text: "Q37. I have keys that open no locks, space with no room, and you can enter without going outside. What am I?",
    options: ["A keyboard", "A piano", "A vault", "A maze"],
    answer: 0
  },
  {
    num: 38,
    round: 5,
    roundLabel: "ROUND 5 - LATERAL RIDDLES",
    accent: "#ff2a85",
    text: "Q38. What can travel all around the world without leaving its corner?",
    options: ["A compass", "A spider", "A satellite", "A postage stamp"],
    answer: 3
  },
  {
    num: 39,
    round: 5,
    roundLabel: "ROUND 5 - LATERAL RIDDLES",
    accent: "#ff2a85",
    text: "Q39. You measure my life in hours and I serve you by expiring. I'm quick when I'm thin and slow when I'm fat. What am I?",
    options: ["A candle", "A battery", "An hourglass", "A campfire"],
    answer: 0
  },
  {
    num: 40,
    round: 5,
    roundLabel: "ROUND 5 - LATERAL RIDDLES",
    accent: "#ff2a85",
    text: "Q40. A man pushes his car to a hotel and tells the owner he's bankrupt. Why?",
    options: ["His car broke down", "He is playing Monopoly", "He lost his wallet", "The hotel is too expensive"],
    answer: 1
  }
];
