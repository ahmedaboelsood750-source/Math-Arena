const STORAGE_CONFIG_KEY = "math_arena_config_v2";
const STORAGE_HIGHSCORE_KEY = "math_arena_highscore_v2";
const STORAGE_RESULT_KEY = "math_arena_last_result_v2";
const DEFAULT_TEAM_NAMES = ["Team Alpha", "Team Beta", "Team Gamma", "Team Delta"];

const UNIT_OPTIONS_BY_GRADE = {
 grade1: [
    { value: "all", label: "All Units (Units 1, 2 & 3)" },
    { value: "unit1", label: "Unit 1: Ratio, Variation & Similarity" },
    { value: "unit2", label: "Unit 2: Angles, Radians & Sectors" },
    { value: "unit3", label: "Unit 3: Complex Numbers & Quadratics" },
  ],
  grade2: [
    { value: "all", label: "All Grade 2 Units (Units 5 & 6)" },
    { value: "unit5", label: "Unit 5: Linear Algebra" },
    { value: "unit6", label: "Unit 6: Trigonometry" },
  ],
};

const QUESTION_BANK = [
  // ================= GRADE 1 QUESTIONS =================

  // ==========================================
  // GRADE 1 - UNIT 1 (50 QUESTIONS)
  // ==========================================
  {
    id: "u1-1",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "If 2/5 = a/15, what is the value of a + 4?",
    options: ["6", "10", "12", "14"],
    answerIndex: 1,
    explanation: "a = (2 × 15) / 5 = 6. Thus, a + 4 = 6 + 4 = 10."
  },
  {
    id: "u1-2",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "A ratio is a comparison between two quantities of the ______ kind.",
    options: ["same", "different", "opposite", "inverse"],
    answerIndex: 0,
    explanation: "By definition, ratio compares two quantities of the same kind and unit."
  },
  {
    id: "u1-3",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "If 5 : x = 10 : 14, find the value of x.",
    options: ["5", "7", "10", "12"],
    answerIndex: 1,
    explanation: "x = (5 × 14) / 10 = 7."
  },
  {
    id: "u1-4",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "The fourth proportional to 3, 6, 8 is:",
    options: ["12", "14", "16", "18"],
    answerIndex: 2,
    explanation: "3 / 6 = 8 / x ⇒ x = (6 × 8) / 3 = 16."
  },
  {
    id: "u1-5",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "If the ratio of boys to girls is 3:2 and there are 15 boys, the number of girls is:",
    options: ["8", "10", "12", "15"],
    answerIndex: 1,
    explanation: "3 / 2 = 15 / girls ⇒ girls = (2 × 15) / 3 = 10."
  },
  {
    id: "u1-6",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "medium",
    question: "If 4 : 10 = (x + 1) : 20, then x = ______",
    options: ["6", "7", "8", "9"],
    answerIndex: 1,
    explanation: "x + 1 = (4 × 20) / 10 = 8 ⇒ x = 8 - 1 = 7."
  },
  {
    id: "u1-7",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "If a, b, c, d are proportional quantities, then:",
    options: ["a × b = c × d", "a × d = b × c", "a × c = b × d", "a + d = b + c"],
    answerIndex: 1,
    explanation: "In proportion a/b = c/d, product of extremes equals product of means: a × d = b × c."
  },
  {
    id: "u1-8",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "The product of the extremes is equal to the product of the ______.",
    options: ["means", "ratios", "factors", "numerators"],
    answerIndex: 0,
    explanation: "Basic fundamental property of proportion."
  },
  {
    id: "u1-9",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "The ratio 25 : 35 in its simplest form is:",
    options: ["3 : 5", "5 : 7", "5 : 8", "7 : 5"],
    answerIndex: 1,
    explanation: "Divide both terms by GCD (5): 25÷5 : 35÷5 = 5 : 7."
  },
  {
    id: "u1-10",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "If 3 : 7 = x : 21, then x = ______",
    options: ["6", "7", "9", "12"],
    answerIndex: 2,
    explanation: "x = (3 × 21) / 7 = 9."
  },
  {
    id: "u1-11",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Direct Variation",
    difficulty: "easy",
    question: "Direct variation is a relation between two variables such that when one increases, the other increases by the same ______.",
    options: ["amount", "ratio", "constant", "difference"],
    answerIndex: 1,
    explanation: "Direct variation maintains a constant ratio between variables."
  },
  {
    id: "u1-12",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Direct Variation",
    difficulty: "easy",
    question: "If y ∝ x, the relationship can be written as:",
    options: ["y = k / x", "y = k x", "x y = k", "y = x + k"],
    answerIndex: 1,
    explanation: "Direct variation equation is y = k x where k ≠ 0."
  },
  {
    id: "u1-13",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Direct Variation",
    difficulty: "easy",
    question: "If y ∝ x, then which of the following is correct?",
    options: ["y1 / y2 = x1 / x2", "y1 / y2 = x2 / x1", "y1 × y2 = x1 × x2", "y1 + y2 = x1 + x2"],
    answerIndex: 0,
    explanation: "In direct variation, y1 / y2 = x1 / x2."
  },
  {
    id: "u1-14",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Direct Variation",
    difficulty: "medium",
    question: "If 10 factory workers produce 200 items per day, how many items are produced by 15 workers?",
    options: ["250", "280", "300", "350"],
    answerIndex: 2,
    explanation: "Items = (200 / 10) × 15 = 20 × 15 = 300 items."
  },
  {
    id: "u1-15",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Direct Variation",
    difficulty: "medium",
    question: "An irrigation pump pumps 60 liters of water in 3 hours. The volume pumped in 5 hours is:",
    options: ["80 L", "90 L", "100 L", "120 L"],
    answerIndex: 2,
    explanation: "Volume = (60 / 3) × 5 = 20 × 5 = 100 L."
  },
  {
    id: "u1-16",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "easy",
    question: "If y ∝ 1/x, and y = 6 when x = 2, the constant of variation k is:",
    options: ["3", "4", "8", "12"],
    answerIndex: 3,
    explanation: "k = x × y = 2 × 6 = 12."
  },
  {
    id: "u1-17",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "easy",
    question: "In inverse variation, if variable x is doubled, variable y is:",
    options: ["doubled", "halved", "squared", "unchanged"],
    answerIndex: 1,
    explanation: "Inverse variation means doubling one quantity halves the other."
  },
  {
    id: "u1-18",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "easy",
    question: "If x y = 24, then y = 4 when x = ______",
    options: ["4", "6", "8", "12"],
    answerIndex: 1,
    explanation: "x = 24 / 4 = 6."
  },
  {
    id: "u1-19",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "medium",
    question: "If 5 workers complete a task in 12 hours, how many hours will 10 workers take?",
    options: ["4 hours", "6 hours", "8 hours", "10 hours"],
    answerIndex: 1,
    explanation: "Inverse variation: Time = (5 × 12) / 10 = 6 hours."
  },
  {
    id: "u1-20",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "medium",
    question: "If y varies inversely as x, and y1 = 10 when x1 = 12, find y2 when x2 = 15.",
    options: ["6", "8", "9", "10"],
    answerIndex: 1,
    explanation: "y2 = (x1 × y1) / x2 = (12 × 10) / 15 = 8."
  },
  {
    id: "u1-21",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "medium",
    question: "A car travels a fixed distance in 2 hours at 60 km/h. If speed increases to 80 km/h, the time needed is:",
    options: ["1.2 hours", "1.5 hours", "1.8 hours", "2.5 hours"], answerIndex: 1,
    explanation: "Distance = 60 × 2 = 120 km. Time = 120 / 80 = 1.5 hours."
  },
  {
    id: "u1-22",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "medium",
    question: "If pressure P varies inversely as volume V, and P = 12 when V = 4 L, find P when V = 6 L.",
    options: ["6", "8", "9", "10"],
    answerIndex: 1,
    explanation: "P2 = (P1 × V1) / V2 = (12 × 4) / 6 = 8."
  },
  {
    id: "u1-23",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "medium",
    question: "If 4 machines take 18 hours to finish a job, how many hours will 9 machines take?",
    options: ["6 hours", "8 hours", "10 hours", "12 hours"],
    answerIndex: 1,
    explanation: "Time = (4 × 18) / 9 = 8 hours."
  },
  {
    id: "u1-24",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "easy",
    question: "If y varies inversely as x, the ratio y1 / y2 equals:",
    options: ["x1 / x2", "x2 / x1", "x1 × x2", "y2 / y1"],
    answerIndex: 1,
    explanation: "In inverse variation, y1 / y2 = x2 / x1."
  },
  {
    id: "u1-25",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "easy",
    question: "Two polygons are similar if their corresponding angles are ______ and corresponding sides are ______.",
    options: ["congruent, proportional", "proportional, congruent", "equal, equal", "parallel, perpendicular"],
    answerIndex: 0,
    explanation: "Conditions for similarity: congruent angles and proportional sides."
  },
  {
    id: "u1-26",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "easy",
    question: "The symbol used to denote similarity between two polygons is:",
    options: ["≡", "≅", "~", "="],
    answerIndex: 2,
    explanation: "The tilde symbol '~' denotes similarity."
  },
  {
    id: "u1-27",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "easy",
    question: "If corresponding sides of two similar polygons are 6 cm and 9 cm, the similarity ratio is:",
    options: ["1 : 2", "2 : 3", "3 : 4", "3 : 2"],
    answerIndex: 1,
    explanation: "Scale factor = 6 / 9 = 2 / 3."
  },
  {
    id: "u1-28",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "medium",
    question: "If the scale factor from polygon A to B is 3, a side of 5 cm in A corresponds to a side of ______ in B.",
    options: ["10 cm", "12 cm", "15 cm", "20 cm"],
    answerIndex: 2,
    explanation: "Corresponding side = 5 × 3 = 15 cm."
  },
  {
    id: "u1-29",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "medium",
    question: "If scale factor is 1/2 and a side in the first polygon is 12 cm, the corresponding side in the second is:",
    options: ["4 cm", "6 cm", "8 cm", "24 cm"],
    answerIndex: 1,
    explanation: "Corresponding side = 12 × (1/2) = 6 cm."
  },
  {
    id: "u1-30",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "hard",
    question: "If trapezoid ABCD ~ EFGH with scale factor 2/3 and perimeter of ABCD = 22 cm, perimeter of EFGH =",
    options: ["28 cm", "30 cm", "33 cm", "36 cm"],
    answerIndex: 2,
    explanation: "Ratio of perimeters = ratio of sides ⇒ 22 / P2 = 2 / 3 ⇒ P2 = (22 × 3) / 2 = 33 cm."
  },
  {
    id: "u1-31",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity Applications",
    difficulty: "medium",
    question: "If the ratio of sides in two similar triangles is 1:3 and smaller perimeter is 12 cm, larger perimeter is:",
    options: ["24 cm", "30 cm", "36 cm", "48 cm"],
    answerIndex: 2,
    explanation: "Perimeter ratio = 1 : 3. Larger perimeter = 12 × 3 = 36 cm."
  },
  {
    id: "u1-32",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity Applications",
    difficulty: "easy",
    question: "The scale factor between two equilateral triangles with side lengths 6 cm and 11 cm is:",
    options: ["6 : 11", "11 : 6", "1 : 2", "3 : 5"],
    answerIndex: 0,
    explanation: "All equilateral triangles are similar. Scale factor = 6 : 11."
  },
  {
    id: "u1-33",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity Applications",
    difficulty: "hard",
    question: "In ΔABC, DE || BC. If AD = 4, DB = 2, DE = 6, find BC.",
    options: ["7.5 cm", "8 cm", "9 cm", "12 cm"],
    answerIndex: 2,
    explanation: "AB = AD + DB = 6. ΔADE ~ ΔABC ⇒ AD/AB = DE/BC ⇒ 4/6 = 6/BC ⇒ BC = (36)/4 = 9 cm."
  },
  {
    id: "u1-34",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity Applications",
    difficulty: "hard",
    question: "A 1.8 m tall student stands 3 m from a mirror that is 10 m from a tree. Find tree height.",
    options: ["4.5 m", "5.4 m", "6.0 m", "7.2 m"],
    answerIndex: 2,
    explanation: "By similar triangles: Height / 10 = 1.8 / 3 ⇒ Height = (1.8 × 10) / 3 = 6.0 m."
  },
  {
    id: "u1-35",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity Applications",
    difficulty: "hard",
    question: "In right ΔABC at A, AD ⊥ BC. If BD = 4 cm and DC = 9 cm, find AD.",
    options: ["5 cm", "6 cm", "7 cm", "8 cm"],
    answerIndex: 1,
    explanation: "Euclidean Theorem: AD² = BD × DC = 4 × 9 = 36 ⇒ AD = 6 cm."
  },
  {
    id: "u1-36",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "Find the fourth proportional to 3, 9, 12:",
    options: ["24", "30", "36", "40"],
    answerIndex: 2,
    explanation: "3 / 9 = 12 / x ⇒ x = (9 × 12) / 3 = 36."
  },
  {
    id: "u1-37",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "Which of the following can form a valid ratio?",
    options: ["5 kg : 3 kg", "5 kg : 3 m", "5 L : 3 kg", "5 cm : 3 kg"],
    answerIndex: 0,
    explanation: "Ratios must compare quantities with the same unit of measure."
  },
  {
    id: "u1-38",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "3 : 6 = x : 10. The value of x is:",
    options: ["2", "3", "4", "5"],
    answerIndex: 3,
    explanation: "x = (3 × 10) / 6 = 5."
  },
  {
    id: "u1-39",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Ratio and Proportion",
    difficulty: "easy",
    question: "The simplest form of 18 : 24 is:",
    options: ["9 : 12", "1 : 3", "3 : 4", "4 : 3"],
    answerIndex: 2,
    explanation: "18÷6 : 24÷6 = 3 : 4."
  },
  {
    id: "u1-40",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Direct Variation",
    difficulty: "easy",
    question: "If y ∝ x and y = 12 when x = 4, then k is:",
    options: ["3", "6", "7", "1"],
    answerIndex: 0,
    explanation: "k = y / x = 12 / 4 = 3."
  },
  {
    id: "u1-41",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Direct Variation",
    difficulty: "medium",
    question: "A worker earns 200 EGP for 4 hours. How much will he earn for 7 hours?",
    options: ["250 EGP", "350 EGP", "300 EGP", "450 EGP"],
    answerIndex: 1,
    explanation: "Earnings = (200 / 4) × 7 = 50 × 7 = 350 EGP."
  },
  {
    id: "u1-42",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "medium",
    question: "If y varies inversely as x and y = 20 when x = 5, what is the equation of variation?",
    options: ["y = 4x", "y = 100/x", "y = x/4", "xy = 25"],
    answerIndex: 1,
    explanation: "k = x × y = 5 × 20 = 100 ⇒ y = 100 / x."
  },
  {
    id: "u1-43",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "medium",
    question: "If y ∝ 1/x and y = 14 when x = 3, what is y when x = 6?",
    options: ["28", "7", "42", "18"],
    answerIndex: 1,
    explanation: "y2 = (y1 × x1) / x2 = (14 × 3) / 6 = 7."
  },
  {
    id: "u1-44",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Inverse Variation",
    difficulty: "medium",
    question: "If 8 workers finish a task in 6 hours, how many hours will 12 workers take?",
    options: ["4 hours", "9 hours", "5 hours", "3 hours"],
    answerIndex: 0,
    explanation: "Time = (8 × 6) / 12 = 4 hours."
  },
  {
    id: "u1-45",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "easy",
    question: "Two polygons are similar when:",
    options: [
      "Corresponding angles are congruent and corresponding sides are proportional",
      "Corresponding sides are equal only",
      "Their areas are equal",
      "Their perimeters are equal"
    ],
    answerIndex: 0,
    explanation: "Requires both equal angles and proportional sides."
  },
  {
    id: "u1-46",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "easy",
    question: "If two corresponding sides are 8 cm and 12 cm, scale factor from first to second is:",
    options: ["2/3", "3/2", "4", "20"],
    answerIndex: 1,
    explanation: "Scale factor from 1st to 2nd = 12 / 8 = 3 / 2."
  },
  {
    id: "u1-47",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "easy",
    question: "If the scale factor k = 1/4, the transformation is a:",
    options: ["enlargement", "reduction", "congruence", "rotation"],
    answerIndex: 1,
    explanation: "Since 0 < k < 1, it represents a reduction."
  },
  {
    id: "u1-48",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity of Polygons",
    difficulty: "easy",
    question: "Which geometric statement is always correct?",
    options: ["All rectangles are similar", "All squares are similar", "All parallelograms are similar", "All rhombuses are similar"],
    answerIndex: 1,
    explanation: "All regular polygons of the same number of sides (like squares) are similar."
  },
  {
    id: "u1-49",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity Applications",
    difficulty: "easy",
    question: "If scale factor between two similar triangles equals 1, the triangles are:",
    options: ["Right-angled", "Congruent", "Equilateral", "Isosceles"],
    answerIndex: 1,
    explanation: "When scale factor k = 1, figures are congruent."
  },
  {
    id: "u1-50",
    grade: "grade1",
    unit: "unit1",
    lesson: "Unit 1 • Similarity Applications",
    difficulty: "hard",
    question: "Ahmed (1.5 m) is 2 m from a mirror, 6 m from a giraffe. Giraffe height is:",
    options: ["3.0 m", "4.5 m", "5.0 m", "6.5 m"],
    answerIndex: 1,
    explanation: "Height / 6 = 1.5 / 2 ⇒ Height = (1.5 × 6) / 2 = 4.5 m."
  },

  // ==========================================
  // GRADE 1 - UNIT 2 (50 QUESTIONS)
  // ==========================================
  {
    id: "u2-1",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "A directed angle is an ordered pair of two ______ that share a common origin.",
    options: ["lines", "rays", "segments", "vectors"],
    answerIndex: 1,
    explanation: "By definition, a directed angle is formed by an ordered pair of rays."
  },
  {
    id: "u2-2",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "In the directed angle (OA, OB), the initial side is:",
    options: ["ray OA", "ray OB", "line AB", "point O"],
    answerIndex: 0,
    explanation: "In ordered pair (OA, OB), the first ray OA is the initial side."
  },
  {
    id: "u2-3",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "In the directed angle (OA, OB), the terminal side is:",
    options: ["ray OA", "ray OB", "line AB", "point O"],
    answerIndex: 1,
    explanation: "In ordered pair (OA, OB), the second ray OB is the terminal side."
  },
  {
    id: "u2-4",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "A directed angle is in standard position if its vertex lies at:",
    options: ["(1, 0)", "(0, 1)", "the origin (0,0)", "any point"],
    answerIndex: 2,
    explanation: "Standard position requires vertex at origin (0,0)."
  },
  {
    id: "u2-5",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The initial side of an angle in standard position lies on the:",
    options: ["positive x-axis", "negative x-axis", "positive y-axis", "negative y-axis"],
    answerIndex: 0,
    explanation: "Standard position requires initial side on positive x-axis."
  },
  {
    id: "u2-6",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The measure of a directed angle is negative when rotation is:",
    options: ["counter-clockwise", "clockwise", "horizontal", "vertical"],
    answerIndex: 1,
    explanation: "Clockwise rotation gives a negative angle measure."
  },
  {
    id: "u2-7",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "If positive measure of a directed angle is 70°, its negative measure is:",
    options: ["-110°", "-290°", "-200°", "-70°"],
    answerIndex: 1,
    explanation: "Negative measure = 70° - 360° = -290°."
  },
  {
    id: "u2-8",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The angle of measure 135° lies in which quadrant?",
    options: ["First", "Second", "Third", "Fourth"],
    answerIndex: 1,
    explanation: "90° < 135° < 180°, so it lies in Quadrant II."
  },
  {
    id: "u2-9",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "An angle measuring 360° is called a ______ angle.",
    options: ["acute", "obtuse", "quadrantal", "reflex"],
    answerIndex: 2,
    explanation: "Angles ending on axes (0°, 90°, 180°, 270°, 360°) are quadrantal angles."
  },
  {
    id: "u2-10",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The coterminal angle of 50° obtained by adding one rotation is:",
    options: ["310°", "410°", "500°", "770°"],
    answerIndex: 1,
    explanation: "50° + 360° = 410°."
  },
  {
    id: "u2-11",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "medium",
    question: "The least positive measure of the angle -400° is:",
    options: ["40°", "140°", "320°", "340°"],
    answerIndex: 2,
    explanation: "-400° + 2(360°) = -400° + 720° = 320°."
  },
  {
    id: "u2-12",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "medium",
    question: "A directed angle with negative measure -215° has positive measure equal to:",
    options: ["145°", "215°", "135°", "45°"],
    answerIndex: 0,
    explanation: "Positive measure = 360° - 215° = 145°."
  },
  {
    id: "u2-13",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The sum of absolute values of positive and negative measures of an angle is:",
    options: ["90°", "180°", "270°", "360°"],
    answerIndex: 3,
    explanation: "|θ_pos| + |θ_neg| = 360°."
  },
  {
    id: "u2-14",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "One full anticlockwise rotation equals:",
    options: ["180°", "270°", "360°", "720°"],
    answerIndex: 2,
    explanation: "A complete rotation counter-clockwise is +360°."
  },
  {
    id: "u2-15",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The terminal side of the angle 90° lies on the:",
    options: ["positive x-axis", "positive y-axis", "negative x-axis", "negative y-axis"],
    answerIndex: 1,
    explanation: "90° terminates on the positive y-axis."
  },
  {
    id: "u2-16",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The angle 45° lies in quadrant:",
    options: ["I", "II", "III", "IV"],
    answerIndex: 0,
    explanation: "0° < 45° < 90° ⇒ Quadrant I."
  },
  {
    id: "u2-17",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The angle 250° lies in quadrant:",
    options: ["I", "II", "III", "IV"],
    answerIndex: 2,
    explanation: "180° < 250° < 270° ⇒ Quadrant III."
  },
  {
    id: "u2-18",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The angle 300° lies in quadrant:",
    options: ["I", "II", "III", "IV"],
    answerIndex: 3,
    explanation: "270° < 300° < 360° ⇒ Quadrant IV."
  },
  {
    id: "u2-19",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The negative measure of 120° is:",
    options: ["-60°", "-120°", "-240°", "-300°"],
    answerIndex: 2,
    explanation: "120° - 360° = -240°."
  },
  {
    id: "u2-20",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The angle -90° has the same terminal side as positive angle:",
    options: ["90°", "180°", "270°", "360°"],
    answerIndex: 2,
    explanation: "-90° + 360° = 270°."
  },
  {
    id: "u2-21",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The coterminal angle of 30° obtained by subtracting one full rotation is:",
    options: ["-300°", "-330°", "-360°", "-150°"],
    answerIndex: 1,
    explanation: "30° - 360° = -330°."
  },
  {
    id: "u2-22",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "medium",
    question: "The least positive measure of the angle 900° is:",
    options: ["90°", "180°", "270°", "360°"],
    answerIndex: 1,
    explanation: "900° - 2(360°) = 900° - 720° = 180°."
  },
  {
    id: "u2-23",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "hard",
    question: "The least positive measure of the angle -1110° is:",
    options: ["30°", "210°", "330°", "300°"],
    answerIndex: 2,
    explanation: "-1110° + 4(360°) = -1110° + 1440° = 330°."
  },
  {
    id: "u2-24",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "hard",
    question: "If 2x and 80° are coterminal angles where 0° < x < 180°, find x.",
    options: ["30°", "40°", "50°", "80°"],
    answerIndex: 1,
    explanation: "2x = 80° ⇒ x = 40°."
  },
  {
    id: "u2-25",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Angle Measures",
    difficulty: "easy",
    question: "A degree is divided into ______ minutes.",
    options: ["10", "30", "60", "100"],
    answerIndex: 2,
    explanation: "1 degree (1°) = 60 minutes (60')."
  },
  {
    id: "u2-26",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Angle Measures",
    difficulty: "easy",
    question: "A minute is divided into ______ seconds.",
    options: ["10", "30", "60", "100"],
    answerIndex: 2,
    explanation: "1 minute (1') = 60 seconds (60'')."
  },
  {
    id: "u2-27",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Angle Measures",
    difficulty: "easy",
    question: "A quarter of a complete turn is equal to:",
    options: ["45°", "90°", "180°", "270°"],
    answerIndex: 1,
    explanation: "(1/4) × 360° = 90°."
  },
  {
    id: "u2-28",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "easy",
    question: "Arc length formula in radians is L = ______",
    options: ["r × θ", "r / θ", "r² × θ", "2 × r × θ"],
    answerIndex: 0,
    explanation: "L = r × θ(rad)."
  },
  {
    id: "u2-29",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Angle Measures",
    difficulty: "easy",
    question: "If 2π radians = 360°, then π radians is equivalent to:",
    options: ["90°", "180°", "270°", "360°"],
    answerIndex: 1,
    explanation: "π rad = 360° / 2 = 180°."
  },
  {
    id: "u2-30",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "easy",
    question: "A circular sector is bounded by two ______ and an arc.",
    options: ["chords", "radii", "secants", "tangents"],
    answerIndex: 1,
    explanation: "Definition of sector: region enclosed by two radii and an arc."
  },
  {
    id: "u2-31",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "easy",
    question: "A circular segment is bounded by a ______ and an arc.",
    options: ["chord", "radius", "diameter", "tangent"],
    answerIndex: 0,
    explanation: "Definition of segment: region enclosed by a chord and an arc."
  },
  {
    id: "u2-32",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "medium",
    question: "Area of a sector in terms of radius r and arc length L is:",
    options: ["r L", "(1/2) r L", "r² L", "(1/2) r² L"],
    answerIndex: 1,
    explanation: "Area = (1/2) × r × L."
  },
  {
    id: "u2-33",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "medium",
    question: "Area of a sector when angle θ is in radians is:",
    options: ["(1/2) r θ", "(1/2) r² θ", "r² θ", "2 r² θ"],
    answerIndex: 1,
    explanation: "Area = (1/2) r² θ(rad)."
  },
  {
    id: "u2-34",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "medium",
    question: "Area of a sector when central angle θ is in degrees is:",
    options: ["(θ°/180°) πr²", "(θ°/360°) πr²", "(θ°/360°) 2πr", "(θ°/90°) πr²"],
    answerIndex: 1,
    explanation: "Area = (θ° / 360°) × π r²."
  },
  {
    id: "u2-35",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "easy",
    question: "The perimeter P of a circular sector is:",
    options: ["r + L", "2r + L", "r + 2L", "2r + 2L"],
    answerIndex: 1,
    explanation: "Perimeter = radius + radius + arc length = 2r + L."
  },
  {
    id: "u2-36",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Angle Measures",
    difficulty: "easy",
    question: "90° in radians equals:",
    options: ["π/4", "π/3", "π/2", "π"],
    answerIndex: 2,
    explanation: "90° × (π / 180°) = π/2 rad."
  },
  {
    id: "u2-37",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "medium",
    question: "If r = 9 cm and sector perimeter = 28 cm, find arc length L.",
    options: ["8 cm", "10 cm", "12 cm", "14 cm"],
    answerIndex: 1,
    explanation: "P = 2r + L ⇒ 28 = 2(9) + L ⇒ L = 28 - 18 = 10 cm."
  },
  {
    id: "u2-38",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "medium",
    question: "If r = 12 cm and L = 18 cm, central angle in radians is:",
    options: ["1.2 rad", "1.5 rad", "2.0 rad", "2.5 rad"],
    answerIndex: 1,
    explanation: "θ = L / r = 18 / 12 = 1.5 rad."
  },
  {
    id: "u2-39",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The negative measure of angle 100° is:",
    options: ["-80°", "-260°", "-100°", "-280°"],
    answerIndex: 1,
    explanation: "100° - 360° = -260°."
  },
  {
    id: "u2-40",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "The angle 200° lies in which quadrant?",
    options: ["First", "Second", "Third", "Fourth"],
    answerIndex: 2,
    explanation: "180° < 200° < 270° ⇒ Quadrant III."
  },
  {
    id: "u2-41",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "easy",
    question: "Which of the following is a quadrantal angle?",
    options: ["45°", "135°", "180°", "225°"],
    answerIndex: 2,
    explanation: "180° lies on the negative x-axis."
  },
  {
    id: "u2-42",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "medium",
    question: "The least positive measure of angle -70° is:",
    options: ["70°", "110°", "290°", "250°"],
    answerIndex: 2,
    explanation: "-70° + 360° = 290°."
  },
  {
    id: "u2-43",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Directed Angles",
    difficulty: "medium",
    question: "The angle 780° lies in quadrant:",
    options: ["First", "Second", "Third", "Fourth"],
    answerIndex: 0,
    explanation: "780° - 2(360°) = 60° ⇒ Quadrant I."
  },
  {
    id: "u2-44",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Angle Measures",
    difficulty: "easy",
    question: "A full rotation is divided into ______ equal parts in degree measure.",
    options: ["100", "180", "300", "360"],
    answerIndex: 3,
    explanation: "By definition, full circle = 360 degrees."
  },
  {
    id: "u2-45",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Angle Measures",
    difficulty: "easy",
    question: "360° in radians equals:",
    options: ["2π", "π", "π/2", "π/4"],
    answerIndex: 0,
    explanation: "Full circle in radians = 2π."
  },
  {
    id: "u2-46",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "easy",
    question: "Which formula gives arc length L of a sector?",
    options: ["L = r θ", "L = r / θ", "L = 2πr θ", "L = πr²"],
    answerIndex: 0,
    explanation: "L = r × θ(rad)."
  },
  {
    id: "u2-47",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Angle Measures",
    difficulty: "easy",
    question: "60° in radians equals:",
    options: ["π/6", "π/3", "π/2", "2π/3"],
    answerIndex: 1,
    explanation: "60° × (π / 180°) = π/3."
  },
  {
    id: "u2-48",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "medium",
    question: "If r = 4 cm and L = 6 cm, sector area is:",
    options: ["10 cm²", "12 cm²", "24 cm²", "48 cm²"],
    answerIndex: 1,
    explanation: "Area = (1/2) × 4 × 6 = 12 cm²."
  },
  {
    id: "u2-49",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "medium",
    question: "If r = 10 cm and θ = 1.5 rad, sector area is:",
    options: ["15 cm²", "50 cm²", "75 cm²", "150 cm²"],
    answerIndex: 2,
    explanation: "Area = (1/2) × (10)² × 1.5 = 0.5 × 100 × 1.5 = 75 cm²."
  },
  {
    id: "u2-50",
    grade: "grade1",
    unit: "unit2",
    lesson: "Unit 2 • Sectors and Arcs",
    difficulty: "medium",
    question: "A gear has radius r = 12 cm and arc length L = 18 cm. Its angle of rotation in radians is:",
    options: ["0.67 rad", "1.5 rad", "6 rad", "30 rad"],
    answerIndex: 1,
    explanation: "θ = L / r = 18 / 12 = 1.5 rad."
  },

  // ==========================================
  // GRADE 1 - UNIT 3 (50 QUESTIONS)
  // ==========================================
  {
    id: "u3-1",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "The value of i² is:",
    options: ["1", "-1", "i", "-i"],
    answerIndex: 1,
    explanation: "By definition of imaginary unit, i² = -1."
  },
  {
    id: "u3-2",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "The value of i³ is:",
    options: ["1", "-1", "i", "-i"],
    answerIndex: 3,
    explanation: "i³ = i² × i = -1 × i = -i."
  },
  {
    id: "u3-3",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "The value of i⁴ is:",
    options: ["1", "-1", "i", "-i"],
    answerIndex: 0,
    explanation: "i⁴ = (i²)² = (-1)² = 1."
  },
  {
    id: "u3-4",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "The value of i²² is:",
    options: ["1", "-1", "i", "-i"],
    answerIndex: 1,
    explanation: "22 ÷ 4 = 5 remainder 2 ⇒ i²² = i² = -1."
  },
  {
    id: "u3-5",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "√(-25) equals:",
    options: ["-5", "5", "-5i", "5i"],
    answerIndex: 3,
    explanation: "√(-25) = √(25) × √(-1) = 5i."
  },
  {
    id: "u3-6",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "If x² = -9, then x =",
    options: ["±3", "3i", "±3i", "-3i"],
    answerIndex: 2,
    explanation: "x = ±√(-9) = ±3i."
  },
  {
    id: "u3-7",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "The value of i³⁶ is:",
    options: ["1", "-1", "i", "-i"],
    answerIndex: 0,
    explanation: "36 is divisible by 4 ⇒ i³⁶ = 1."
  },
  {
    id: "u3-8",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "√(-16) equals:",
    options: ["-4", "4", "4i", "-4i"],
    answerIndex: 2,
    explanation: "√(-16) = √(16) × √(-1) = 4i."
  },
  {
    id: "u3-9",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "The real part of complex number -3 + 5i is:",
    options: ["-3", "5", "5i", "-3i"],
    answerIndex: 0,
    explanation: "In a + bi, the real part is a = -3."
  },
  {
    id: "u3-10",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "The imaginary part of complex number 7i - 2 is:",
    options: ["-2", "7", "7i", "2"],
    answerIndex: 1,
    explanation: "Rewritten as -2 + 7i, imaginary part coefficient is 7."
  },
  {
    id: "u3-11",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "medium",
    question: "If x + y i = 5 - 2i, then (x, y) =",
    options: ["(5, 2)", "(5, -2)", "(-5, 2)", "(-5, -2)"],
    answerIndex: 1,
    explanation: "Equal complex numbers: real = real (x=5), imag = imag (y=-2)."
  },
  {
    id: "u3-12",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "medium",
    question: "If (x + 1) + 2y i = 5 - 8i, find x and y.",
    options: ["x=4, y=-4", "x=5, y=-4", "x=4, y=4", "x=6, y=-4"],
    answerIndex: 0,
    explanation: "x + 1 = 5 ⇒ x = 4; 2y = -8 ⇒ y = -4."
  },
  {
    id: "u3-13",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "easy",
    question: "In 9 - 11i, real part and imaginary part are respectively:",
    options: ["9, 11", "9, -11", "-11, 9", "9, -11i"],
    answerIndex: 1,
    explanation: "Real part = 9, imaginary coefficient = -11."
  },
  {
    id: "u3-14",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "If (2 + 3i) + (a + bi) = 5 + 4i, find a and b.",
    options: ["a=3, b=1", "a=2, b=1", "a=3, b=7", "a=7, b=1"],
    answerIndex: 0,
    explanation: "2 + a = 5 ⇒ a = 3; 3 + b = 4 ⇒ b = 1."
  },
  {
    id: "u3-15",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "easy",
    question: "The value of (i - 1) + (i + 1) is:",
    options: ["0", "2", "2i", "-2i"],
    answerIndex: 2,
    explanation: "(-1 + 1) + (i + i) = 0 + 2i = 2i."
  },
  {
    id: "u3-16",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "If (8 - 3i) - (a + bi) = 2 - 5i, find a and b.",
    options: ["a=6, b=2", "a=6, b=-2", "a=10, b=2", "a=6, b=8"],
    answerIndex: 0,
    explanation: "8 - a = 2 ⇒ a = 6; -3 - b = -5 ⇒ b = 2."
  },
  {
    id: "u3-17",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "easy",
    question: "The result of (9 + 4i) - (3 + 2i) is:",
    options: ["6 + 6i", "6 + 2i", "12 + 6i", "6 - 2i"],
    answerIndex: 1,
    explanation: "(9 - 3) + (4i - 2i) = 6 + 2i."
  },
  {
    id: "u3-18",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "(3 + i)(1 + i) equals:",
    options: ["2 + 4i", "4 + 4i", "3 + i", "2 + 2i"],
    answerIndex: 0,
    explanation: "3 + 3i + i + i² = 3 + 4i - 1 = 2 + 4i."
  },
  {
    id: "u3-19",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "(1 + 2i)(3 - i) equals:",
    options: ["5 + 5i", "1 + 5i", "5 + 7i", "3 - 2i"],
    answerIndex: 0,
    explanation: "3 - i + 6i - 2i² = 3 + 5i + 2 = 5 + 5i."
  },
  {
    id: "u3-20",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "easy",
    question: "The product of a complex number and its conjugate is always a ______ number.",
    options: ["purely imaginary", "positive real", "negative real", "complex"],
    answerIndex: 1,
    explanation: "(a + bi)(a - bi) = a² + b², which is always a non-negative real number."
  },
  {
    id: "u3-21",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "(3 - 2i)² equals:",
    options: ["5 - 12i", "13 - 12i", "9 + 4i", "5 + 12i"],
    answerIndex: 0,
    explanation: "9 - 12i + 4i² = 9 - 12i - 4 = 5 - 12i."
  },
  {
    id: "u3-22",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "hard",
    question: "5 ÷ (2 - i) in standard form is:",
    options: ["2 - i", "2 + i", "1 + 2i", "5 + 5i"],
    answerIndex: 1,
    explanation: "5(2 + i) / (2² + (-1)²) = 5(2 + i) / 5 = 2 + i."
  },
  {
    id: "u3-23",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "If Z = 6 - 8i, find Z × Z̄.",
    options: ["28", "36", "64", "100"],
    answerIndex: 3,
    explanation: "Z × Z̄ = 6² + (-8)² = 36 + 64 = 100."
  },
  {
    id: "u3-24",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "easy",
    question: "(a + bi)(a - bi) = ______",
    options: ["a² - b²", "a² + b²", "a² + b²i", "(a-b)²"],
    answerIndex: 1,
    explanation: "Difference of squares with i² = -1 gives a² - (b²i²) = a² + b²."
  },
  {
    id: "u3-25",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Conjugate Numbers",
    difficulty: "easy",
    question: "The conjugate of -4i is:",
    options: ["-4", "4", "4i", "-4i"],
    answerIndex: 2,
    explanation: "Conjugate changes sign of imaginary part: -(-4i) = 4i."
  },
  {
    id: "u3-26",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Conjugate Numbers",
    difficulty: "easy",
    question: "The conjugate of 3 + 4i is:",
    options: ["3 - 4i", "-3 + 4i", "-3 - 4i", "4 + 3i"],
    answerIndex: 0,
    explanation: "Conjugate of a + bi is a - bi ⇒ 3 - 4i."
  },
  {
    id: "u3-27",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Conjugate Numbers",
    difficulty: "easy",
    question: "The conjugate of 5 - 2i is:",
    options: ["5 + 2i", "-5 - 2i", "-5 + 2i", "2 - 5i"],
    answerIndex: 0,
    explanation: "Conjugate of 5 - 2i is 5 + 2i."
  },
  {
    id: "u3-28",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Conjugate Numbers",
    difficulty: "easy",
    question: "The conjugate of the real number 7 is:",
    options: ["-7", "7i", "7", "-7i"],
    answerIndex: 2,
    explanation: "Real numbers are their own conjugates."
  },
  {
    id: "u3-29",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "easy",
    question: "The discriminant of ax² + bx + c = 0 is:",
    options: ["b² - ac", "b² - 4ac", "b - 4ac", "√(b² - 4ac)"],
    answerIndex: 1,
    explanation: "Discriminant formula Δ = b² - 4ac."
  },
  {
    id: "u3-30",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "easy",
    question: "If Δ > 0, the quadratic equation has two ______ real roots.",
    options: ["distinct", "equal", "complex non-real", "zero"],
    answerIndex: 0,
    explanation: "Positive discriminant indicates two distinct real roots."
  },
  {
    id: "u3-31",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "easy",
    question: "If Δ = 0, the quadratic equation has two ______ real roots.",
    options: ["distinct", "equal", "complex non-real", "imaginary"],
    answerIndex: 1,
    explanation: "Zero discriminant indicates one repeated (two equal) real root."
  },
  {
    id: "u3-32",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "easy",
    question: "If Δ < 0, the quadratic equation has two ______ roots.",
    options: ["distinct real", "equal real", "complex non-real", "zero"],
    answerIndex: 2,
    explanation: "Negative discriminant indicates complex non-real roots."
  },
  {
    id: "u3-33",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "easy",
    question: "For x² - 5x + 6 = 0, coefficients (a, b, c) are:",
    options: ["(1, 5, 6)", "(1, -5, 6)", "(-1, -5, 6)", "(1, -5, -6)"],
    answerIndex: 1,
    explanation: "a = 1, b = -5, c = 6."
  },
  {
    id: "u3-34",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "medium",
    question: "For x² - 4x + 4 = 0, the discriminant Δ is:",
    options: ["-16", "0", "16", "32"],
    answerIndex: 1,
    explanation: "Δ = (-4)² - 4(1)(4) = 16 - 16 = 0."
  },
  {
    id: "u3-35",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "medium",
    question: "For x² + x + 1 = 0, discriminant Δ =",
    options: ["-3", "0", "3", "5"],
    answerIndex: 0,
    explanation: "Δ = (1)² - 4(1)(1) = 1 - 4 = -3."
  },
  {
    id: "u3-36",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "The value of i⁴⁴ is:",
    options: ["i", "-i", "1", "-1"],
    answerIndex: 2,
    explanation: "44 is divisible by 4 ⇒ i⁴⁴ = 1."
  },
  {
    id: "u3-37",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "The imaginary part of Z = 5 - 2i is:",
    options: ["5", "2", "-2", "-2i"],
    answerIndex: 2,
    explanation: "The coefficient of i is -2."
  },
  {
    id: "u3-38",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "easy",
    question: "√(-25) equals:",
    options: ["-5", "5", "-5i", "5i"],
    answerIndex: 3,
    explanation: "√25 × √(-1) = 5i."
  },
  {
    id: "u3-39",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Complex Numbers",
    difficulty: "medium",
    question: "If (2x - 3) + 4yi = 7 + 12i, find values of x and y.",
    options: ["x=5, y=3", "x=3, y=5", "x=-5, y=3", "x=5, y=-3"],
    answerIndex: 0,
    explanation: "2x - 3 = 7 ⇒ 2x = 10 ⇒ x = 5; 4y = 12 ⇒ y = 3."
  },
  {
    id: "u3-40",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "If z1 = 5 + 7i and z2 = 2 - 3i, find z1 + z2.",
    options: ["3 + 4i", "7 + 4i", "3 + 10i", "7 + 10i"],
    answerIndex: 1,
    explanation: "(5 + 2) + (7i - 3i) = 7 + 4i."
  },
  {
    id: "u3-41",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "Simplified form of (4 - 5i) + (2 + 9i) is:",
    options: ["6 + 4i", "5 - 2i", "3 + 7i", "2 - 2i"],
    answerIndex: 0,
    explanation: "(4 + 2) + (-5i + 9i) = 6 + 4i."
  },
  {
    id: "u3-42",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "Sum of (4 + 5i) and (3 - 8i) is:",
    options: ["-3 + 3i", "4 + i", "7 - 3i", "2 + 4i"],
    answerIndex: 2,
    explanation: "(4 + 3) + (5i - 8i) = 7 - 3i."
  },
  {
    id: "u3-43",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Conjugate Numbers",
    difficulty: "easy",
    question: "The conjugate of 4 - 7i is:",
    options: ["-4 + 7i", "4 + 7i", "-4 - 7i", "7 - 4i"],
    answerIndex: 1,
    explanation: "Conjugate of 4 - 7i is 4 + 7i."
  },
  {
    id: "u3-44",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "easy",
    question: "(2i)(3i) equals:",
    options: ["6", "-6", "6i", "-5"],
    answerIndex: 1,
    explanation: "6i² = 6(-1) = -6."
  },
  {
    id: "u3-45",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "medium",
    question: "(5 + i)(5 - i) equals:",
    options: ["24", "26", "25 - i", "10"],
    answerIndex: 1,
    explanation: "5² + 1² = 25 + 1 = 26."
  },
  {
    id: "u3-46",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Operations on Complex Numbers",
    difficulty: "hard",
    question: "10 ÷ (2 + i) in standard form equals:",
    options: ["4 + 2i", "2 - i", "4 - 2i", "20 - 10i"],
    answerIndex: 2,
    explanation: "10(2 - i) / (2² + 1²) = 10(2 - i) / 5 = 2(2 - i) = 4 - 2i."
  },
  {
    id: "u3-47",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "easy",
    question: "The discriminant of x² - 5x + 6 = 0 is:",
    options: ["1", "4", "25", "24"],
    answerIndex: 0,
    explanation: "Δ = (-5)² - 4(1)(6) = 25 - 24 = 1."
  },
  {
    id: "u3-48",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "easy",
    question: "The type of roots of x² - 4x + 4 = 0 is:",
    options: ["Two distinct real roots", "Two equal real roots", "Two complex roots", "No roots"],
    answerIndex: 1,
    explanation: "Δ = 16 - 16 = 0 ⇒ Two equal real roots."
  },
  {
    id: "u3-49",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "hard",
    question: "For x² + 4x + k = 0, condition for two distinct real roots is:",
    options: ["k > 4", "k = 4", "k < 4", "k > 0"],
    answerIndex: 2,
    explanation: "Δ > 0 ⇒ 4² - 4(1)(k) > 0 ⇒ 16 - 4k > 0 ⇒ 4k < 16 ⇒ k < 4."
  },
  {
    id: "u3-50",
    grade: "grade1",
    unit: "unit3",
    lesson: "Unit 3 • Quadratic Equations",
    difficulty: "medium",
    question: "Before finding discriminant of x(x + 3) = -5, standard form is:",
    options: ["x² + 3x + 5 = 0", "x² + 3x - 5 = 0", "x² - 3x + 5 = 0", "x² - 3x - 5 = 0"],
    answerIndex: 0,
    explanation: "x² + 3x = -5 ⇒ x² + 3x + 5 = 0."
  },

  

  // ================= GRADE 2 QUESTIONS =================
  
  
  // ==========================================
  // GRADE 2 - UNIT 5: LINEAR ALGEBRA (50 QUESTIONS)
  // ==========================================
  {
    id: "u5-1",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "easy",
    question: "If 2x - 3 < 1, what is the solution set in ℝ?",
    options: ["]-∞, 2[", "[-∞, 2]", "]2, ∞[", "[2, ∞["],
    answerIndex: 0,
    explanation: "2x < 4 ⇒ x < 2, so the solution set in ℝ is ]-∞, 2[."
  },
  {
    id: "u5-2",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "easy",
    question: "The solution set of the inequality 3x - 1 ≥ 5 in ℝ is:",
    options: ["]-∞, 2[", "[2, ∞[", "]2, ∞[", "]-∞, 2]"],
    answerIndex: 1,
    explanation: "3x ≥ 6 ⇒ x ≥ 2, so the solution set is [2, ∞[."
  },
  {
    id: "u5-3",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "easy",
    question: "When multiplying or dividing both sides of an inequality by a negative real number, the direction of the inequality symbol:",
    options: ["stays the same", "changes (reverses)", "becomes equality", "becomes zero"],
    answerIndex: 1,
    explanation: "Multiplying or dividing an inequality by a negative number reverses the inequality sign."
  },
  {
    id: "u5-4",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "medium",
    question: "Solve -3 ≤ 2x - 1 ≤ 5 in ℝ:",
    options: ["[-1, 3]", "]-1, 3[", "[-2, 2]", "[0, 4]"],
    answerIndex: 0,
    explanation: "-3 + 1 ≤ 2x ≤ 5 + 1 ⇒ -2 ≤ 2x ≤ 6 ⇒ -1 ≤ x ≤ 3, S.S = [-1, 3]."
  },
  {
    id: "u5-5",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "easy",
    question: "If x > 1, the solution set in ℝ is:",
    options: ["]-∞, 1[", "]-∞, 1]", "]1, ∞[", "[1, ∞["],
    answerIndex: 2,
    explanation: "All real numbers strictly greater than 1 form the open interval ]1, ∞[."
  },
  {
    id: "u5-6",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "medium",
    question: "Solve 11 - 2x ≤ 7 in ℝ:",
    options: ["[2, ∞[", "]-∞, 2]", "]2, ∞[", "]-∞, 2["],
    answerIndex: 0,
    explanation: "-2x ≤ -4 ⇒ x ≥ 2 (dividing by -2 flips the sign), S.S = [2, ∞[."
  },
  {
    id: "u5-7",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "medium",
    question: "If -2 < x < 1, what is the range of 3x + 7?",
    options: ["1 < 3x + 7 < 10", "-6 < 3x + 7 < 3", "-1 < 3x + 7 < 8", "4 < 3x + 7 < 10"],
    answerIndex: 0,
    explanation: "-6 < 3x < 3 ⇒ -6 + 7 < 3x + 7 < 3 + 7 ⇒ 1 < 3x + 7 < 10."
  },
  {
    id: "u5-8",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "medium",
    question: "Solve 3x + 2 < 11 in ℝ:",
    options: ["]-∞, 3[", "[3, ∞[", "]3, ∞[", "]-∞, 3]"],
    answerIndex: 0,
    explanation: "3x < 9 ⇒ x < 3, S.S = ]-∞, 3[."
  },
  {
    id: "u5-9",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "medium",
    question: "Solve -2 ≤ 3x + 1 < 7 in ℝ:",
    options: ["[-1, 2[", "]-1, 2]", "[-1, 2]", "]-2, 2["],
    answerIndex: 0,
    explanation: "-3 ≤ 3x < 6 ⇒ -1 ≤ x < 2, S.S = [-1, 2[."
  },
  {
    id: "u5-10",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Inequalities",
    difficulty: "hard",
    question: "Solve 3x - 1 ≥ 5x + 3 in ℝ:",
    options: ["]-∞, -2]", "[-2, ∞[", "]2, ∞[", "]-∞, 2]"],
    answerIndex: 0,
    explanation: "-2x ≥ 4 ⇒ x ≤ -2, S.S = ]-∞, -2]."
  },
  {
    id: "u5-11",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Systems of Linear Inequalities",
    difficulty: "easy",
    question: "The best way to solve a system of linear inequalities in ℝ² is using the ______ method.",
    options: ["algebraic", "graphical", "substitution", "matrix"],
    answerIndex: 1,
    explanation: "Graphing each inequality on the coordinate plane shows the overlapping solution region."
  },
  {
    id: "u5-12",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Systems of Linear Inequalities",
    difficulty: "easy",
    question: "The boundary line for the inequality x ≤ 3 is:",
    options: ["x = 3 dashed", "x = 3 solid", "y = 3 solid", "y = 3 dashed"],
    answerIndex: 1,
    explanation: "Because of ≤, the boundary line x = 3 is included and drawn as a solid line."
  },
  {
    id: "u5-13",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Systems of Linear Inequalities",
    difficulty: "easy",
    question: "Which type of boundary line is used for y > 4?",
    options: ["Solid line", "Dashed line", "Vertical line only", "No boundary line"],
    answerIndex: 1,
    explanation: "Strict inequality (>) uses a dashed line since points on the line are not included."
  },
  {
    id: "u5-14",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Systems of Linear Inequalities",
    difficulty: "easy",
    question: "For the inequality x > 1, is the origin (0, 0) in the solution region?",
    options: [
      "Yes, because 0 > 1",
      "Yes, because 0 < 1",
      "No, because 0 > 1 is false",
      "No, because 0 = 1"
    ],
    answerIndex: 2,
    explanation: "Substituting x = 0 gives 0 > 1, which is false, so (0, 0) is not in the solution region."
  },
  {
    id: "u5-15",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Systems of Linear Inequalities",
    difficulty: "easy",
    question: "The solution set of a system of linear inequalities is the ______ region of all inequalities.",
    options: ["outer", "overlapped (intersection)", "complement", "vertical"],
    answerIndex: 1,
    explanation: "The feasible region is the overlap (intersection) satisfying every inequality in the system."
  },
  {
    id: "u5-16",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Systems of Linear Inequalities",
    difficulty: "easy",
    question: "To determine which half-plane satisfies an inequality (when not on the line), we commonly test:",
    options: ["(5, 5)", "(0, 0)", "(10, 10)", "(-5, -5)"],
    answerIndex: 1,
    explanation: "The origin (0, 0) simplifies substitution whenever the boundary does not pass through it."
  },
  {
    id: "u5-17",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Systems of Linear Inequalities",
    difficulty: "medium",
    question: "Which point lies in the solution region of x + 2y ≤ 7?",
    options: ["(2, 3)", "(3, 3)", "(1, 1)", "(-1, 5)"],
    answerIndex: 2,
    explanation: "For (1, 1): 1 + 2(1) = 3 ≤ 7 (True)."
  },
  {
    id: "u5-18",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Systems of Linear Inequalities",
    difficulty: "medium",
    question: "Which point lies in the solution region of the system x + y > 3 and y < 4?",
    options: ["(2, 1)", "(1, 4)", "(2, 2)", "(5, -1)"],
    answerIndex: 2,
    explanation: "For (2, 2): 2 + 2 = 4 > 3 and 2 < 4; both inequalities hold."
  },
  {
    id: "u5-19",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Programming",
    difficulty: "easy",
    question: "In linear programming, the function we want to maximize or minimize is called the ______ function.",
    options: ["constraint", "objective", "identity", "quadratic"],
    answerIndex: 1,
    explanation: "The objective function (such as Z = ax + by) represents profit, cost, or another goal."
  },
  {
    id: "u5-20",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Programming",
    difficulty: "easy",
    question: "Non-negativity constraints x ≥ 0 and y ≥ 0 restrict the feasible region to the:",
    options: ["first quadrant", "second quadrant", "third quadrant", "fourth quadrant"],
    answerIndex: 0,
    explanation: "Both x ≥ 0 and y ≥ 0 correspond to the first quadrant (including axes)."
  },
  {
    id: "u5-21",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Programming",
    difficulty: "easy",
    question: "Optimal values of a linear objective function over a bounded feasible region occur at:",
    options: ["the origin only", "interior points only", "vertices (corner points)", "midpoints of edges"],
    answerIndex: 2,
    explanation: "By the Fundamental Theorem of Linear Programming, extrema occur at corner points."
  },
  {
    id: "u5-22",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Programming",
    difficulty: "medium",
    question: "If Z = 5x + 2y, what is the value of Z at (2, 3)?",
    options: ["12", "16", "18", "20"],
    answerIndex: 1,
    explanation: "Z = 5(2) + 2(3) = 10 + 6 = 16."
  },
  {
    id: "u5-23",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Programming",
    difficulty: "medium",
    question: "If feasible vertices are (0, 0), (4, 0), (2, 3), and (0, 4), the maximum value of Z = 3x + 4y is:",
    options: ["12", "16", "18", "20"],
    answerIndex: 2,
    explanation: "At (2, 3): Z = 3(2) + 4(3) = 6 + 12 = 18 (greatest among vertices)."
  },
  {
    id: "u5-24",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Linear Programming",
    difficulty: "hard",
    question: "For constraints x ≥ 0, y ≥ 0, x + y ≤ 5, 2x + y ≤ 8, the maximum of P = 3x + 2y is:",
    options: ["10", "12", "13", "15"],
    answerIndex: 2,
    explanation: "Vertices are (0, 0), (4, 0), (3, 2), (0, 5); P(3, 2) = 3(3) + 2(2) = 13."
  },
  {
    id: "u5-25",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Inverse Function",
    difficulty: "easy",
    question: "If a relation consists of ordered pairs (x, y), its inverse consists of ordered pairs:",
    options: ["(-x, -y)", "(y, x)", "(1/x, 1/y)", "(x, -y)"],
    answerIndex: 1,
    explanation: "Interchanging the coordinates (x, y) gives (y, x)."
  },
  {
    id: "u5-26",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Inverse Function",
    difficulty: "easy",
    question: "The domain of f⁻¹ is equal to the ______ of f.",
    options: ["domain", "range", "slope", "intercept"],
    answerIndex: 1,
    explanation: "Domain and range swap between a function and its inverse."
  },
  {
    id: "u5-27",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Inverse Function",
    difficulty: "easy",
    question: "The graphs of f and f⁻¹ are symmetric with respect to the line:",
    options: ["x = 0", "y = 0", "y = x", "y = -x"],
    answerIndex: 2,
    explanation: "Reflection across the line y = x maps (x, y) to (y, x)."
  },
  {
    id: "u5-28",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Inverse Function",
    difficulty: "easy",
    question: "If f⁻¹ is the inverse of f, then f⁻¹(f(x)) equals:",
    options: ["0", "1", "x", "1/x"],
    answerIndex: 2,
    explanation: "Composing a function with its inverse returns the input x."
  },
  {
    id: "u5-29",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Inverse Function",
    difficulty: "medium",
    question: "If f(x) = 2x - 3, then f⁻¹(x) is:",
    options: ["(x + 3)/2", "(x - 3)/2", "x/2 + 3", "x/2 - 3"],
    answerIndex: 0,
    explanation: "x = 2y - 3 ⇒ 2y = x + 3 ⇒ y = (x + 3)/2."
  },
  {
    id: "u5-30",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Inverse Function",
    difficulty: "medium",
    question: "If f(x) = 2x - 1, find f⁻¹(3):",
    options: ["5", "1", "2", "0"],
    answerIndex: 2,
    explanation: "2y - 1 = 3 ⇒ 2y = 4 ⇒ y = 2, so f⁻¹(3) = 2."
  },
  {
    id: "u5-31",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Inverse Function",
    difficulty: "hard",
    question: "If f(x) = x² - 1 for x ≥ 0, then f⁻¹(x) is:",
    options: ["√(x - 1)", "√(x + 1)", "(x + 1)²", "x² + 1"],
    answerIndex: 1,
    explanation: "x = y² - 1 ⇒ y² = x + 1 ⇒ y = √(x + 1) for x ≥ -1."
  },
  {
    id: "u5-32",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Exponential Equations",
    difficulty: "easy",
    question: "For any non-zero real number a, a⁰ equals:",
    options: ["0", "1", "a", "-1"],
    answerIndex: 1,
    explanation: "Any non-zero base raised to the zero power equals 1."
  },
  {
    id: "u5-33",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Exponential Equations",
    difficulty: "easy",
    question: "For a ≠ 0, a⁻ⁿ is equal to:",
    options: ["-aⁿ", "1/aⁿ", "n/a", "a/n"],
    answerIndex: 1,
    explanation: "Negative exponent rule: a⁻ⁿ = 1 / aⁿ."
  },
  {
    id: "u5-34",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Exponential Equations",
    difficulty: "easy",
    question: "If aᵐ = aⁿ where a ∉ {0, 1, -1}, then:",
    options: ["m + n = 0", "m = n", "m = -n", "mn = 1"],
    answerIndex: 1,
    explanation: "Equal bases (with valid base) imply equal exponents: m = n."
  },
  {
    id: "u5-35",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Exponential Equations",
    difficulty: "medium",
    question: "If 3⁴ˣ = 3¹², then x equals:",
    options: ["2", "3", "4", "8"],
    answerIndex: 1,
    explanation: "4x = 12 ⇒ x = 3."
  },
  {
    id: "u5-36",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Exponential Equations",
    difficulty: "medium",
    question: "Find x if 8ˣ⁺⁵ = 8²⁰:",
    options: ["15", "20", "5", "25"],
    answerIndex: 0,
    explanation: "x + 5 = 20 ⇒ x = 15."
  },
  {
    id: "u5-37",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Exponential Equations",
    difficulty: "medium",
    question: "Solve 2ˣ⁺¹ = 1:",
    options: ["1", "-1", "-2", "0"],
    answerIndex: 1,
    explanation: "2ˣ⁺¹ = 2⁰ ⇒ x + 1 = 0 ⇒ x = -1."
  },
  {
    id: "u5-38",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Exponential Equations",
    difficulty: "hard",
    question: "If 8²ˣ⁺⁴ = 16⁴⁻ˣ, find x:",
    options: ["2/5", "1/4", "-1/4", "-2/5"],
    answerIndex: 0,
    explanation: "2³⁽²ˣ⁺⁴⁾ = 2⁴⁽⁴⁻ˣ⁾ ⇒ 6x + 12 = 16 - 4x ⇒ 10x = 4 ⇒ x = 2/5."
  },
  {
    id: "u5-39",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Logarithmic Function",
    difficulty: "easy",
    question: "If 2³ = 8, then log₂ 8 equals:",
    options: ["2", "3", "4", "8"],
    answerIndex: 1,
    explanation: "log_b y = x means bˣ = y; since 2³ = 8, log₂ 8 = 3."
  },
  {
    id: "u5-40",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Logarithmic Function",
    difficulty: "easy",
    question: "log₇ 1 equals:",
    options: ["0", "1", "7", "undefined"],
    answerIndex: 0,
    explanation: "Since 7⁰ = 1, log₇ 1 = 0."
  },
  {
    id: "u5-41",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Logarithmic Function",
    difficulty: "easy",
    question: "log₅ 5 equals:",
    options: ["0", "1", "5", "25"],
    answerIndex: 1,
    explanation: "Since 5¹ = 5, log₅ 5 = 1."
  },
  {
    id: "u5-42",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Logarithmic Function",
    difficulty: "medium",
    question: "Find x if log₃ x = 3:",
    options: ["6", "9", "27", "81"],
    answerIndex: 2,
    explanation: "x = 3³ = 27."
  },
  {
    id: "u5-43",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Logarithmic Function",
    difficulty: "medium",
    question: "Find x if log_x 49 = 2 (with x > 0, x ≠ 1):",
    options: ["7", "-7", "14", "24.5"],
    answerIndex: 0,
    explanation: "x² = 49 ⇒ x = 7 (since base must be positive)."
  },
  {
    id: "u5-44",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Properties of Logarithms",
    difficulty: "easy",
    question: "logₐ(xy) is equal to:",
    options: ["logₐ x + logₐ y", "logₐ x - logₐ y", "logₐ x × logₐ y", "logₐ x ÷ logₐ y"],
    answerIndex: 0,
    explanation: "Product rule of logarithms: logₐ(xy) = logₐ x + logₐ y."
  },
  {
    id: "u5-45",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Properties of Logarithms",
    difficulty: "easy",
    question: "logₐ(x / y) is equal to:",
    options: ["logₐ x + logₐ y", "logₐ x - logₐ y", "logₐ x × logₐ y", "(logₐ x)/(logₐ y)"],
    answerIndex: 1,
    explanation: "Quotient rule of logarithms: logₐ(x/y) = logₐ x - logₐ y."
  },
  {
    id: "u5-46",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Properties of Logarithms",
    difficulty: "easy",
    question: "logₐ(xⁿ) equals:",
    options: ["n + logₐ x", "n logₐ x", "(logₐ x)ⁿ", "logₐ(nx)"],
    answerIndex: 1,
    explanation: "Power rule of logarithms brings the exponent n to the front: n logₐ x."
  },
  {
    id: "u5-47",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Properties of Logarithms",
    difficulty: "easy",
    question: "logₐ x × log_x a equals:",
    options: ["0", "1", "2", "a"],
    answerIndex: 1,
    explanation: "Change of base shows log_x a = 1 / logₐ x, so their product is 1."
  },
  {
    id: "u5-48",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Properties of Logarithms",
    difficulty: "medium",
    question: "Evaluate log₇ 16 × log₂ 49:",
    options: ["2", "4", "8", "16"],
    answerIndex: 2,
    explanation: "(4 log 2 / log 7) × (2 log 7 / log 2) = 4 × 2 = 8."
  },
  {
    id: "u5-49",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Properties of Logarithms",
    difficulty: "hard",
    question: "Solve log₂(log₃ x) = 1 in ℝ:",
    options: ["3", "6", "8", "9"],
    answerIndex: 3,
    explanation: "log₃ x = 2¹ = 2 ⇒ x = 3² = 9."
  },
  {
    id: "u5-50",
    grade: "grade2",
    unit: "unit5",
    lesson: "Unit 5 • Properties of Logarithms",
    difficulty: "hard",
    question: "Solve log₃(x + 1) + log₃(x - 1) = log₃ 8 in ℝ:",
    options: ["{3}", "{-3, 3}", "{9}", "{4}"],
    answerIndex: 0,
    explanation: "log₃(x² - 1) = log₃ 8 ⇒ x² - 1 = 8 ⇒ x² = 9 ⇒ x = 3 (x = -3 rejected as x - 1 > 0)."
  },

  // ==========================================
  // GRADE 2 - UNIT 6: TRIGONOMETRY (50 QUESTIONS)
  // ==========================================
  {
    id: "u6-1",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "easy",
    question: "sin²θ + cos²θ is equal to:",
    options: ["0", "1", "tan²θ", "sec²θ"],
    answerIndex: 1,
    explanation: "Fundamental Pythagorean trigonometric identity: sin²θ + cos²θ = 1."
  },
  {
    id: "u6-2",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "easy",
    question: "1 + tan²θ is equal to:",
    options: ["sin²θ", "cos²θ", "sec²θ", "csc²θ"],
    answerIndex: 2,
    explanation: "Dividing sin²θ + cos²θ = 1 by cos²θ gives 1 + tan²θ = sec²θ."
  },
  {
    id: "u6-3",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "easy",
    question: "1 + cot²θ is equal to:",
    options: ["sin²θ", "cos²θ", "sec²θ", "csc²θ"],
    answerIndex: 3,
    explanation: "Dividing sin²θ + cos²θ = 1 by sin²θ gives 1 + cot²θ = csc²θ."
  },
  {
    id: "u6-4",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "easy",
    question: "The simplest form of (tan θ · cot θ) / sec θ is:",
    options: ["sin θ", "cos θ", "sec θ", "csc θ"],
    answerIndex: 1,
    explanation: "tan θ · cot θ = 1, and 1 / sec θ = cos θ."
  },
  {
    id: "u6-5",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "easy",
    question: "sin θ · cos θ · tan θ in simplest form equals:",
    options: ["sin²θ", "cos²θ", "tan²θ", "1 - sin²θ"],
    answerIndex: 0,
    explanation: "sin θ · cos θ · (sin θ / cos θ) = sin²θ."
  },
  {
    id: "u6-6",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "easy",
    question: "sin(90° - θ) · csc(90° - θ) equals:",
    options: ["1", "sin²θ", "cos²θ", "sin θ cos θ"],
    answerIndex: 0,
    explanation: "Any trig ratio multiplied by its reciprocal equals 1."
  },
  {
    id: "u6-7",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "medium",
    question: "tan θ + cot θ is equal to:",
    options: ["sec θ + csc θ", "sec θ · csc θ", "1", "tan θ · csc θ"],
    answerIndex: 1,
    explanation: "(sin θ / cos θ) + (cos θ / sin θ) = (sin²θ + cos²θ)/(sin θ cos θ) = sec θ · csc θ."
  },
  {
    id: "u6-8",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "medium",
    question: "csc θ - sin θ is equal to:",
    options: ["cos θ · sec θ", "cos θ · cot θ", "sin θ · tan θ", "cot θ"],
    answerIndex: 1,
    explanation: "(1/sin θ) - sin θ = (1 - sin²θ)/sin θ = cos²θ/sin θ = cos θ · cot θ."
  },
  {
    id: "u6-9",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "medium",
    question: "If sin θ = 3/5 and cos θ = 4/5, then tan θ equals:",
    options: ["4/3", "3/4", "5/3", "5/4"],
    answerIndex: 1,
    explanation: "tan θ = sin θ / cos θ = (3/5) / (4/5) = 3/4."
  },
  {
    id: "u6-10",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Trigonometric Identities",
    difficulty: "hard",
    question: "(1 - sin x)/cos x + cos x/(1 - sin x) simplifies to:",
    options: ["2 sec x", "2 csc x", "2 tan x", "1"],
    answerIndex: 0,
    explanation: "[(1 - sin x)² + cos²x] / [cos x(1 - sin x)] = [2 - 2 sin x] / [cos x(1 - sin x)] = 2 / cos x = 2 sec x."
  },
  {
    id: "u6-11",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Trigonometric Equations",
    difficulty: "easy",
    question: "If 0° ≤ θ < 360° and sin θ + 1 = 0, then θ equals:",
    options: ["0°", "90°", "180°", "270°"],
    answerIndex: 3,
    explanation: "sin θ = -1 on [0°, 360°) occurs at θ = 270°."
  },
  {
    id: "u6-12",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Trigonometric Equations",
    difficulty: "easy",
    question: "If 0° ≤ θ < 360° and cos θ + 1 = 0, then θ equals:",
    options: ["90°", "180°", "270°", "360°"],
    answerIndex: 1,
    explanation: "cos θ = -1 on [0°, 360°) occurs at θ = 180°."
  },
  {
    id: "u6-13",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Trigonometric Equations",
    difficulty: "easy",
    question: "In the fourth quadrant, which trigonometric ratios are positive?",
    options: ["sin and csc", "tan and cot", "cos and sec", "all ratios"],
    answerIndex: 2,
    explanation: "By ASTC, cosine and secant are positive in Quadrant IV."
  },
  {
    id: "u6-14",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Trigonometric Equations",
    difficulty: "medium",
    question: "If 0° ≤ θ < 180° and √3 tan θ - 1 = 0, then θ equals:",
    options: ["30°", "60°", "120°", "150°"],
    answerIndex: 0,
    explanation: "tan θ = 1/√3 > 0; acute reference is 30°, and in [0°, 180°) only 30° applies."
  },
  {
    id: "u6-15",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Trigonometric Equations",
    difficulty: "medium",
    question: "The solution set of cos θ = -1/√2 for θ ∈ ]0°, 360°[ is:",
    options: ["{45°, 135°}", "{135°, 225°}", "{225°, 315°}", "{45°, 315°}"],
    answerIndex: 1,
    explanation: "cos is negative in Q2 and Q3; reference angle is 45° ⇒ 180° - 45° = 135° and 180° + 45° = 225°."
  },
  {
    id: "u6-16",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Trigonometric Equations",
    difficulty: "medium",
    question: "The solution set of tan θ = √3 for θ ∈ ]0°, 360°[ is:",
    options: ["{60°, 120°}", "{60°, 240°}", "{120°, 300°}", "{60°, 300°}"],
    answerIndex: 1,
    explanation: "tan is positive in Q1 and Q3; reference angle is 60° ⇒ 60° and 180° + 60° = 240°."
  },
  {
    id: "u6-17",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Trigonometric Equations",
    difficulty: "hard",
    question: "For 2 sin²θ - 3 sin θ - 2 = 0 on ]0°, 360°[, the valid values of sin θ and θ are:",
    options: [
      "sin θ = -1/2 ⇒ θ ∈ {210°, 330°}",
      "sin θ = 2 ⇒ θ ∈ {30°, 150°}",
      "sin θ = -1/2 ⇒ θ ∈ {150°, 210°}",
      "sin θ = 1/2 ⇒ θ ∈ {30°, 150°}"
    ],
    answerIndex: 0,
    explanation: "(2 sin θ + 1)(sin θ - 2) = 0; sin θ = 2 is impossible, so sin θ = -1/2 in Q3/Q4 gives 210° and 330°."
  },
  {
    id: "u6-18",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sine and Cosine Laws",
    difficulty: "easy",
    question: "Which equation states the Sine Rule for any triangle ABC?",
    options: [
      "a² = b² + c² - 2bc cos A",
      "a / sin A = b / sin B = c / sin C",
      "a + b = c",
      "A + B = 90°"
    ],
    answerIndex: 1,
    explanation: "The law of sines relates each side length to the sine of its opposite angle."
  },
  {
    id: "u6-19",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sine and Cosine Laws",
    difficulty: "easy",
    question: "Which equation states the Cosine Law for side c?",
    options: [
      "c² = a² + b² - 2ab cos C",
      "c² = a² + b² + 2ab cos C",
      "c = a + b",
      "c² = a² - b²"
    ],
    answerIndex: 0,
    explanation: "Law of cosines: c² = a² + b² - 2ab cos C."
  },
  {
    id: "u6-20",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sine and Cosine Laws",
    difficulty: "easy",
    question: "In triangle ABC, if m∠A = 32° and m∠C = 105°, then m∠B equals:",
    options: ["33°", "43°", "53°", "63°"],
    answerIndex: 1,
    explanation: "m∠B = 180° - (32° + 105°) = 180° - 137° = 43°."
  },
  {
    id: "u6-21",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sine and Cosine Laws",
    difficulty: "easy",
    question: "Which set of given information is directly suited for the Cosine Law?",
    options: [
      "Two angles and one side",
      "Two sides and their included angle",
      "One angle only",
      "Three angles only"
    ],
    answerIndex: 1,
    explanation: "SAS (two sides and the included angle) or SSS uses the Cosine Law."
  },
  {
    id: "u6-22",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sine and Cosine Laws",
    difficulty: "easy",
    question: "In any triangle, the largest side is always opposite to the:",
    options: ["smallest angle", "largest angle", "right angle always", "acute angle only"],
    answerIndex: 1,
    explanation: "Side length increases with the measure of its opposite angle in a triangle."
  },
  {
    id: "u6-23",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sine and Cosine Laws",
    difficulty: "medium",
    question: "In ΔABC, a = 10, m∠A = 32°, m∠C = 105°. Side c is approximately:",
    options: ["14.5", "18.2", "19.8", "21.4"],
    answerIndex: 1,
    explanation: "c = 10 sin 105° / sin 32° ≈ 18.2."
  },
  {
    id: "u6-24",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sine and Cosine Laws",
    difficulty: "medium",
    question: "Two sides of a triangle are 7 cm and 9 cm with included angle 120°. The third side is approximately:",
    options: ["11.5 cm", "13.9 cm", "15.2 cm", "16.0 cm"],
    answerIndex: 1,
    explanation: "x² = 7² + 9² - 2(7)(9)cos 120° = 49 + 81 + 63 = 193 ⇒ x = √193 ≈ 13.9 cm."
  },
  {
    id: "u6-25",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sine and Cosine Laws",
    difficulty: "medium",
    question: "In ΔABC, m∠A = 120°, a = 9 cm, c = 7 cm. sin C is approximately:",
    options: ["0.5421", "0.6736", "0.7850", "0.8660"],
    answerIndex: 1,
    explanation: "sin C = (7 sin 120°) / 9 ≈ (7 × 0.8660) / 9 ≈ 0.6736."
  },
  {
    id: "u6-26",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Triangle",
    difficulty: "easy",
    question: "To solve a triangle when given all three side lengths (SSS), which rule is used first?",
    options: ["Sine Law", "Cosine Law", "Tangent Rule", "Angle Bisector Theorem"],
    answerIndex: 1,
    explanation: "SSS uses the Cosine Law to find an angle first."
  },
  {
    id: "u6-27",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Triangle",
    difficulty: "easy",
    question: "In ΔABC, if cos B < 0, then angle B is:",
    options: ["acute", "right", "obtuse", "reflex"],
    answerIndex: 2,
    explanation: "Since B is between 0° and 180°, negative cosine means B is obtuse (90° < B < 180°)."
  },
  {
    id: "u6-28",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Triangle",
    difficulty: "medium",
    question: "In ΔABC, if AB = 7 cm, BC = 8 cm, and CA = 5 cm, the measure of angle BCA is:",
    options: ["30°", "45°", "60°", "90°"],
    answerIndex: 2,
    explanation: "cos C = (7² + 5² - 8²)/(2·7·5) = (49 + 25 - 64)/70 = 10/70 = 1/7? Wait: for 5, 7, 8: cos C = (5² + 8² - 7²)/(2·5·8) = (25 + 64 - 49)/80 = 40/80 = 0.5 ⇒ m∠C = 60°."
  },
  {
    id: "u6-29",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Triangle",
    difficulty: "medium",
    question: "In ΔABC, if m∠A = 45°, b = 18 cm, and c = 24 cm, side a to the nearest tenth is:",
    options: ["15.2 cm", "17.0 cm", "20.5 cm", "29.8 cm"],
    answerIndex: 1,
    explanation: "a² = 18² + 24² - 2(18)(24)cos 45° = 900 - 864(0.7071) ≈ 289.06 ⇒ a ≈ 17.0 cm."
  },
  {
    id: "u6-30",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Triangle",
    difficulty: "medium",
    question: "If a triangle has side lengths a = 11 cm, b = 13 cm, and c = 17 cm, the smallest angle is:",
    options: ["∠A", "∠B", "∠C", "Cannot be determined"],
    answerIndex: 0,
    explanation: "The smallest angle is opposite the shortest side, which is a = 11 cm (∠A)."
  },
  {
    id: "u6-31",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Triangle",
    difficulty: "medium",
    question: "In ΔABC, if a = 72.5 cm, m∠B = 60°, and m∠C = 83°, then m∠A is:",
    options: ["37°", "43°", "97°", "143°"],
    answerIndex: 0,
    explanation: "m∠A = 180° - (60° + 83°) = 37°."
  },
  {
    id: "u6-32",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Solving Triangle",
    difficulty: "hard",
    question: "In ΔABC, if m∠A = 53°, b = 11 cm, and c = 23 cm, side a to the nearest integer is:",
    options: ["12 cm", "15 cm", "19 cm", "21 cm"],
    answerIndex: 2,
    explanation: "a² = 11² + 23² - 2(11)(23)cos 53° = 121 + 529 - 506(0.6018) ≈ 345.5 ⇒ a ≈ 19 cm."
  },
  {
    id: "u6-33",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Applications on Solving Triangle",
    difficulty: "easy",
    question: "The angle between the horizontal line and the line of sight upward to an object is called the angle of:",
    options: ["depression", "elevation", "reflection", "refraction"],
    answerIndex: 1,
    explanation: "Looking upward from the horizontal defines the angle of elevation."
  },
  {
    id: "u6-34",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Applications on Solving Triangle",
    difficulty: "easy",
    question: "In a right-angled triangle, tan θ equals:",
    options: ["opposite / hypotenuse", "adjacent / hypotenuse", "opposite / adjacent", "hypotenuse / opposite"],
    answerIndex: 2,
    explanation: "Tangent is the ratio of opposite side to adjacent side."
  },
  {
    id: "u6-35",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Applications on Solving Triangle",
    difficulty: "medium",
    question: "From 200 m away on level ground, the angle of elevation to the top of a tower is 40°. Height is:",
    options: ["200 sin 40°", "200 cos 40°", "200 tan 40°", "200 / tan 40°"],
    answerIndex: 2,
    explanation: "tan 40° = h / 200 ⇒ h = 200 tan 40°."
  },
  {
    id: "u6-36",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Applications on Solving Triangle",
    difficulty: "medium",
    question: "Two tugboats pull with cables 50 m and 62 m at an angle of 33°. Which law gives distance d between them?",
    options: [
      "d = 50 + 62",
      "d = 50 tan 33°",
      "d² = 50² + 62² - 2(50)(62)cos 33°",
      "d = 62 sin 33°"
    ],
    answerIndex: 2,
    explanation: "Two sides and the included angle (33°) apply directly to the Cosine Law."
  },
  {
    id: "u6-37",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Applications on Solving Triangle",
    difficulty: "hard",
    question: "A person walks 100 m toward a tower; elevation changes from 32° to 62°. Tower height to nearest meter is:",
    options: ["87 m", "94 m", "106 m", "118 m"],
    answerIndex: 1,
    explanation: "In ΔACD, angle at A is 62° - 32° = 30°; AC = 100 sin 32° / sin 30° ≈ 105.98 m; h = AC sin 62° ≈ 94 m."
  },
  {
    id: "u6-38",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sum and Difference of Two Angles",
    difficulty: "easy",
    question: "sin(A - B) is equal to:",
    options: [
      "sin A cos B + cos A sin B",
      "sin A cos B - cos A sin B",
      "cos A cos B - sin A sin B",
      "cos A cos B + sin A sin B"
    ],
    answerIndex: 1,
    explanation: "Sine subtraction formula: sin(A - B) = sin A cos B - cos A sin B."
  },
  {
    id: "u6-39",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sum and Difference of Two Angles",
    difficulty: "easy",
    question: "cos(A + B) is equal to:",
    options: [
      "cos A cos B + sin A sin B",
      "cos A cos B - sin A sin B",
      "sin A cos B + cos A sin B",
      "sin A cos B - cos A sin B"
    ],
    answerIndex: 1,
    explanation: "Cosine addition formula: cos(A + B) = cos A cos B - sin A sin B."
  },
  {
    id: "u6-40",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sum and Difference of Two Angles",
    difficulty: "easy",
    question: "tan(A + B) is equal to:",
    options: [
      "(tan A + tan B)/(1 - tan A tan B)",
      "(tan A - tan B)/(1 + tan A tan B)",
      "(tan A + tan B)/(1 + tan A tan B)",
      "(1 - tan A tan B)/(tan A + tan B)"
    ],
    answerIndex: 0,
    explanation: "Tangent sum identity: tan(A + B) = (tan A + tan B)/(1 - tan A tan B)."
  },
  {
    id: "u6-41",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sum and Difference of Two Angles",
    difficulty: "medium",
    question: "The exact value of sin(75°) is:",
    options: [
      "(√6 - √2)/4",
      "(√6 + √2)/4",
      "(√3 + 1)/2",
      "(√3 - 1)/2"
    ],
    answerIndex: 1,
    explanation: "sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30° = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4."
  },
  {
    id: "u6-42",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sum and Difference of Two Angles",
    difficulty: "medium",
    question: "sin(17°)cos(13°) + cos(17°)sin(13°) equals:",
    options: ["1/2", "√3/2", "1", "0"],
    answerIndex: 0,
    explanation: "Matches sin(17° + 13°) = sin 30° = 1/2."
  },
  {
    id: "u6-43",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sum and Difference of Two Angles",
    difficulty: "medium",
    question: "Which expression is equivalent to tan(45° + C)?",
    options: [
      "(1 - tan C)/(1 + tan C)",
      "(1 + tan C)/(1 - tan C)",
      "(tan C - 1)/(tan C + 1)",
      "1 + tan C"
    ],
    answerIndex: 1,
    explanation: "(tan 45° + tan C)/(1 - tan 45° tan C) = (1 + tan C)/(1 - tan C) since tan 45° = 1."
  },
  {
    id: "u6-44",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sum and Difference of Two Angles",
    difficulty: "medium",
    question: "If A and B are acute with tan A = 2 and tan B = 1/3, then m(A - B) is:",
    options: ["30°", "45°", "60°", "75°"],
    answerIndex: 1,
    explanation: "tan(A - B) = (2 - 1/3)/(1 + 2·1/3) = (5/3)/(5/3) = 1 ⇒ A - B = 45°."
  },
  {
    id: "u6-45",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Sum and Difference of Two Angles",
    difficulty: "hard",
    question: "cos(x - 30°) + sin(x - 60°) simplifies to:",
    options: ["cos x", "sin x", "2 sin x", "0"],
    answerIndex: 1,
    explanation: "cos(x - 30°) + sin(x - 60°) = (√3/2 cos x + 1/2 sin x) + (1/2 sin x - √3/2 cos x) = sin x."
  },
  {
    id: "u6-46",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Double Angle Functions",
    difficulty: "easy",
    question: "sin(2A) is equal to:",
    options: ["2 sin A", "2 cos A", "2 sin A cos A", "sin²A - cos²A"],
    answerIndex: 2,
    explanation: "Double-angle sine formula: sin(2A) = 2 sin A cos A."
  },
  {
    id: "u6-47",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Double Angle Functions",
    difficulty: "easy",
    question: "Which expression equals cos(2A)?",
    options: ["1 - 2 sin²A", "2 sin²A - 1", "1 + 2 cos²A", "2 tan A / (1 - tan²A)"],
    answerIndex: 0,
    explanation: "cos(2A) = cos²A - sin²A = 1 - 2 sin²A = 2 cos²A - 1."
  },
  {
    id: "u6-48",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Double Angle Functions",
    difficulty: "medium",
    question: "If tan A = 3/4 and A is acute, then sin(2A) equals:",
    options: ["12/25", "24/25", "7/25", "14/25"],
    answerIndex: 1,
    explanation: "sin A = 3/5, cos A = 4/5 ⇒ sin(2A) = 2(3/5)(4/5) = 24/25."
  },
  {
    id: "u6-49",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Double Angle Functions",
    difficulty: "medium",
    question: "If tan A = 3/4 and A is acute, then cos(2A) equals:",
    options: ["7/25", "24/25", "-7/25", "1/25"],
    answerIndex: 0,
    explanation: "cos(2A) = cos²A - sin²A = 16/25 - 9/25 = 7/25."
  },
  {
    id: "u6-50",
    grade: "grade2",
    unit: "unit6",
    lesson: "Unit 6 • Double Angle Functions",
    difficulty: "medium",
    question: "If tan A = 1/2, then tan(2A) equals:",
    options: ["1", "4/3", "3/4", "2/3"],
    answerIndex: 1,
    explanation: "tan(2A) = (2 · 1/2) / (1 - (1/2)²) = 1 / (3/4) = 4/3."
  }

];

function getDefaultConfig() {
  return {
    grade: "grade1",
    mode: "solo",
    soloName: "Player 1",
    teamCount: 2,
    teamNames: [...DEFAULT_TEAM_NAMES],
    unit: "all",
    difficulty: "mixed",
    questionCount: 10,
    timerSeconds: 25,
  };
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    return raw ? { ...getDefaultConfig(), ...JSON.parse(raw) } : getDefaultConfig();
  } catch {
    return getDefaultConfig();
  }
}

function saveConfig(config) {
  localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
}

function getHighScore() {
  return Number(localStorage.getItem(STORAGE_HIGHSCORE_KEY) || 0);
}

function updateHighScore(score) {
  if (score > getHighScore()) {
    localStorage.setItem(STORAGE_HIGHSCORE_KEY, String(score));
  }
}

function renderNavHighScore() {
  const highScoreEl = document.getElementById("nav-highscore");
  if (highScoreEl) highScoreEl.textContent = String(getHighScore());
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ==================== HOME PAGE ==================== */
function initHomePage() {
  renderNavHighScore();

  const modal = document.getElementById("rules-modal");
  const openBtn = document.getElementById("open-rules-btn");
  const heroBtn = document.getElementById("hero-rules-btn");
  const closeBtn = document.getElementById("close-rules-btn");

  const openModal = () => modal?.classList.remove("hidden");
  const closeModal = () => modal?.classList.add("hidden");

  openBtn?.addEventListener("click", openModal);
  heroBtn?.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

/* ==================== SETUP PAGE ==================== */
function initSetupPage() {
  renderNavHighScore();
  const config = loadConfig();

  const form = document.getElementById("setup-form");
  const grade1Btn = document.getElementById("grade1-btn");
  const grade2Btn = document.getElementById("grade2-btn");
  const soloBtn = document.getElementById("solo-btn");
  const teamsBtn = document.getElementById("teams-btn");
  const soloGroup = document.getElementById("solo-name-group");
  const teamsGroup = document.getElementById("teams-config-group");
  const soloNameInput = document.getElementById("solo-name-input");
  const teamCountSelect = document.getElementById("team-count-select");
  const teamNamesContainer = document.getElementById("team-names-container");
  const unitSelect = document.getElementById("unit-select");
  const difficultySelect = document.getElementById("difficulty-select");
  const countSelect = document.getElementById("count-select");
  const timerSelect = document.getElementById("timer-select");

  function populateUnitsForGrade(selectedUnit) {
    const list = UNIT_OPTIONS_BY_GRADE[config.grade] || UNIT_OPTIONS_BY_GRADE.grade1;
    unitSelect.innerHTML = "";
    list.forEach((opt) => {
      const optionEl = document.createElement("option");
      optionEl.value = opt.value;
      optionEl.textContent = opt.label;
      unitSelect.appendChild(optionEl);
    });
    const exists = list.some((o) => o.value === selectedUnit);
    unitSelect.value = exists ? selectedUnit : "all";
  }

  function setGrade(grade) {
    config.grade = grade;
    grade1Btn?.classList.toggle("active", grade === "grade1");
    grade2Btn?.classList.toggle("active", grade === "grade2");
    populateUnitsForGrade(unitSelect.value || config.unit);
  }

  function renderTeamInputs(count) {
    teamNamesContainer.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const input = document.createElement("input");
      input.type = "text";
      input.className = "input-field";
      input.value = config.teamNames[i] || DEFAULT_TEAM_NAMES[i];
      input.placeholder = `Team ${i + 1} Name`;
      teamNamesContainer.appendChild(input);
    }
  }

  function setMode(mode) {
    config.mode = mode;
    soloBtn?.classList.toggle("active", mode === "solo");
    teamsBtn?.classList.toggle("active", mode === "teams");
    soloGroup?.classList.toggle("hidden", mode !== "solo");
    teamsGroup?.classList.toggle("hidden", mode !== "teams");
  }

  grade1Btn?.addEventListener("click", () => setGrade("grade1"));
  grade2Btn?.addEventListener("click", () => setGrade("grade2"));
  soloBtn?.addEventListener("click", () => setMode("solo"));
  teamsBtn?.addEventListener("click", () => setMode("teams"));
  teamCountSelect?.addEventListener("change", () => {
    renderTeamInputs(Number(teamCountSelect.value));
  });

  soloNameInput.value = config.soloName || "Player 1";
  teamCountSelect.value = String(config.teamCount || 2);
  difficultySelect.value = config.difficulty || "mixed";
  countSelect.value = String(config.questionCount || 10);
  timerSelect.value = String(config.timerSeconds || 25);

  renderTeamInputs(Number(teamCountSelect.value));
  setMode(config.mode || "solo");
  setGrade(config.grade || "grade1");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const teamInputs = teamNamesContainer.querySelectorAll("input");
    const updatedTeamNames = [...DEFAULT_TEAM_NAMES];
    teamInputs.forEach((inp, idx) => {
      updatedTeamNames[idx] = inp.value.trim() || DEFAULT_TEAM_NAMES[idx];
    });

    const finalConfig = {
      grade: config.grade || "grade1",
      mode: config.mode || "solo",
      soloName: soloNameInput.value.trim() || "Player 1",
      teamCount: Number(teamCountSelect.value),
      teamNames: updatedTeamNames,
      unit: unitSelect.value,
      difficulty: difficultySelect.value,
      questionCount: Number(countSelect.value),
      timerSeconds: Number(timerSelect.value),
    };

    saveConfig(finalConfig);
    window.location.href = "game.html";
  });
}

/* ==================== GAME PAGE ==================== */
function buildQuestionDeck(config) {
  const targetGrade = config.grade || "grade1";
  let pool = QUESTION_BANK.filter((q) => (q.grade || "grade1") === targetGrade);
  if (pool.length === 0) pool = [...QUESTION_BANK];

  if (config.unit !== "all") {
    const unitFiltered = pool.filter((q) => q.unit === config.unit);
    if (unitFiltered.length > 0) pool = unitFiltered;
  }

  if (config.difficulty !== "mixed") {
    const diffFiltered = pool.filter((q) => q.difficulty === config.difficulty);
    if (diffFiltered.length > 0) pool = diffFiltered;
  }

  return shuffleArray(pool).slice(0, Math.min(config.questionCount, pool.length));
}

function initGamePage() {
  const config = loadConfig();
  const deck = buildQuestionDeck(config);

  const gradeBadge = document.getElementById("game-grade-badge");
  const progressEl = document.getElementById("game-progress");
  const lessonEl = document.getElementById("question-lesson");
  const diffEl = document.getElementById("question-difficulty");
  const timerDisplay = document.getElementById("timer-display");
  const timerBar = document.getElementById("timer-bar");
  const scoreboardEl = document.getElementById("scoreboard");
  const questionTextEl = document.getElementById("question-text");
  const optionsGrid = document.getElementById("options-grid");
  const feedbackBox = document.getElementById("feedback-box");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackExplanation = document.getElementById("feedback-explanation");
  const nextBtn = document.getElementById("next-btn");

  if (gradeBadge) {
    gradeBadge.textContent = config.grade === "grade2" ? "Grade 2" : "Grade 1";
  }

  const players =
    config.mode === "teams"
      ? config.teamNames.slice(0, config.teamCount).map((name) => ({ name, score: 0 }))
      : [{ name: config.soloName || "Player 1", score: 0 }];

  let currentIndex = 0;
  let currentTurn = 0;
  let timeLeft = config.timerSeconds;
  let timerId = null;
  let answered = false;

  function renderScoreboard() {
    scoreboardEl.innerHTML = "";
    players.forEach((p, idx) => {
      const div = document.createElement("div");
      div.className = `score-pill ${idx === currentTurn ? "active-turn" : ""}`;
      div.innerHTML = `<span>${p.name}</span><strong>${p.score} pts</strong>`;
      scoreboardEl.appendChild(div);
    });
  }

  function startTimer() {
    clearInterval(timerId);
    timeLeft = config.timerSeconds;
    timerDisplay.textContent = String(timeLeft);
    timerBar.style.width = "100%";

    timerId = setInterval(() => {
      timeLeft -= 1;
      timerDisplay.textContent = String(Math.max(0, timeLeft));
      timerBar.style.width = `${Math.max(0, (timeLeft / config.timerSeconds) * 100)}%`;

      if (timeLeft <= 0) {
        clearInterval(timerId);
        handleAnswer(-1);
      }
    }, 1000);
  }

  function renderQuestion() {
    answered = false;
    feedbackBox.classList.add("hidden");
    const q = deck[currentIndex];

    renderScoreboard();
    progressEl.textContent = `Question ${currentIndex + 1} / ${deck.length}`;
    lessonEl.textContent = q.lesson;
    diffEl.textContent = q.difficulty.toUpperCase();
    questionTextEl.textContent = q.question;

    optionsGrid.innerHTML = "";
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleAnswer(idx));
      optionsGrid.appendChild(btn);
    });

    startTimer();
  }

  function handleAnswer(selectedIndex) {
    if (answered) return;
    answered = true;
    clearInterval(timerId);

    const q = deck[currentIndex];
    const buttons = optionsGrid.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answerIndex) btn.classList.add("correct");
      if (idx === selectedIndex && selectedIndex !== q.answerIndex) btn.classList.add("wrong");
    });

    const isCorrect = selectedIndex === q.answerIndex;
    if (isCorrect) {
      const bonus = timeLeft * 4;
      players[currentTurn].score += 100 + bonus;
      feedbackTitle.textContent = `✅ Correct! (+${100 + bonus} pts)`;
    } else if (selectedIndex === -1) {
      feedbackTitle.textContent = "⏰ Time's Up!";
    } else {
      feedbackTitle.textContent = "❌ Incorrect!";
    }

    feedbackExplanation.textContent = q.explanation;
    nextBtn.textContent = currentIndex === deck.length - 1 ? "See Results 🏆" : "Next Question →";
    feedbackBox.classList.remove("hidden");
    renderScoreboard();
  }

  function goToResults() {
    const sorted = [...players].sort((a, b) => b.score - a.score);
    updateHighScore(sorted[0].score);

    localStorage.setItem(
      STORAGE_RESULT_KEY,
      JSON.stringify({
        grade: config.grade || "grade1",
        mode: config.mode || "solo",
        questionCount: deck.length,
        players: sorted,
      })
    );

    window.location.href = "result.html";
  }

  nextBtn?.addEventListener("click", () => {
    if (currentIndex < deck.length - 1) {
      currentIndex += 1;
      currentTurn = (currentTurn + 1) % players.length;
      renderQuestion();
    } else {
      goToResults();
    }
  });

  renderQuestion();
}

/* ==================== RESULT PAGE ==================== */
function initResultPage() {
  renderNavHighScore();

  const raw = localStorage.getItem(STORAGE_RESULT_KEY);
  const titleEl = document.getElementById("result-title");
  const subtitleEl = document.getElementById("result-subtitle");
  const boardEl = document.getElementById("final-scoreboard");
  const gradeBadgeEl = document.getElementById("result-grade-badge");

  if (!raw) {
    if (titleEl) titleEl.textContent = "No Results Yet";
    if (subtitleEl) subtitleEl.textContent = "Start a match from the setup page to view results.";
    return;
  }

  const data = JSON.parse(raw);
  const sorted = data.players || [];
  const top = sorted[0] || { name: "Player 1", score: 0 };

  if (gradeBadgeEl) {
    gradeBadgeEl.textContent = data.grade === "grade2" ? "Grade 2" : "Grade 1";
  }

  if (titleEl) {
    titleEl.textContent =
      data.mode === "teams" ? `🏆 ${top.name} Wins!` : `Final Score: ${top.score} pts`;
  }

  if (subtitleEl) {
    subtitleEl.textContent = `Completed ${data.questionCount} questions in ${
      data.grade === "grade2" ? "Grade 2" : "Grade 1"
    }.`;
  }

  if (boardEl) {
    boardEl.innerHTML = "";
    sorted.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = "score-pill";
      row.innerHTML = `<span>#${idx + 1} ${p.name}</span><strong>${p.score} pts</strong>`;
      boardEl.appendChild(row);
    });
  }
}

/* ==================== ROUTER ==================== */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "home") initHomePage();
  if (page === "setup") initSetupPage();
  if (page === "game") initGamePage();
  if (page === "result") initResultPage();
});