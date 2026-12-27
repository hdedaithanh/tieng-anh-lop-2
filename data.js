/**
 * Tiếng Anh Lớp 2 - Global Success (GDPT 2018)
 * Bao gồm Học kỳ 1 (Units 1-8), Học kỳ 2 (Units 9-16), Đề ôn thi HK1, 3 mức độ và 4 đáp án A, B, C, D.
 */

window.TiengAnhLop2Data = (function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  const recentKeys = new Set();
  function rememberKey(key) {
    recentKeys.add(key);
    if (recentKeys.size > 60) {
      const first = recentKeys.values().next().value;
      recentKeys.delete(first);
    }
  }

  function buildShuffledQuestion(raw) {
    const correctStr = raw.options[raw.correctIndex];
    const shuffled = shuffle(raw.options);
    return {
      ...raw,
      options: shuffled,
      correctIndex: shuffled.indexOf(correctStr),
    };
  }

  function renderVocabSVG(emoji, wordOrHint, bg, border) {
    return `
      <svg viewBox="0 0 280 96" width="260" height="90" role="img" aria-label="${wordOrHint}">
        <rect x="6" y="6" width="268" height="84" rx="14" fill="${bg || "#EFF6FF"}" stroke="${border || "#93C5FD"}" stroke-width="2"/>
        <text x="52" y="62" text-anchor="middle" font-size="42">${emoji}</text>
        <text x="165" y="56" text-anchor="middle" font-size="16" font-weight="800" fill="#1E293B">${wordOrHint}</text>
      </svg>
    `;
  }

  // Bộ sinh từ vựng động cho Lớp 2
  const VOCAB_HK1 = [
    { en: "pizza", vi: "bánh pi-za", emoji: "🍕", unit: "Unit 1" },
    { en: "popcorn", vi: "bắp rang bơ", emoji: "🍿", unit: "Unit 1" },
    { en: "pasta", vi: "mì ống", emoji: "🍝", unit: "Unit 1" },
    { en: "bike", vi: "xe đạp", emoji: "🚲", unit: "Unit 2" },
    { en: "kite", vi: "con diều", emoji: "🪁", unit: "Unit 2" },
    { en: "kitten", vi: "mèo con", emoji: "🐱", unit: "Unit 2" },
    { en: "sea", vi: "biển", emoji: "🌊", unit: "Unit 3" },
    { en: "sand", vi: "cát", emoji: "🏖️", unit: "Unit 3" },
    { en: "sail", vi: "cánh buồm", emoji: "⛵", unit: "Unit 3" },
    { en: "rainbow", vi: "cầu vồng", emoji: "🌈", unit: "Unit 4" },
    { en: "river", vi: "dòng sông", emoji: "🏞️", unit: "Unit 4" },
    { en: "road", vi: "con đường", emoji: "🛣️", unit: "Unit 4" },
    { en: "square", vi: "hình vuông", emoji: "🟦", unit: "Unit 5" },
    { en: "fox", vi: "con cáo", emoji: "🦊", unit: "Unit 6" },
    { en: "box", vi: "cái hộp", emoji: "📦", unit: "Unit 6" },
    { en: "jam", vi: "mứt", emoji: "🍓", unit: "Unit 7" },
    { en: "juice", vi: "nước ép", emoji: "🧃", unit: "Unit 7" },
    { en: "jelly", vi: "thạch", emoji: "🍮", unit: "Unit 7" },
    { en: "van", vi: "xe tải nhỏ", emoji: "🚐", unit: "Unit 8" },
    { en: "volleyball", vi: "bóng chuyền", emoji: "🏐", unit: "Unit 8" },
  ];

  const VOCAB_HK2 = [
    { en: "yogurt", vi: "sữa chua", emoji: "🥛", unit: "Unit 9" },
    { en: "yo-yo", vi: "con quay yô-yô", emoji: "🪀", unit: "Unit 9" },
    { en: "zebra", vi: "ngựa vằn", emoji: "🦓", unit: "Unit 10" },
    { en: "zoo", vi: "sở thú", emoji: "🦁", unit: "Unit 10" },
    { en: "grapes", vi: "chùm nho", emoji: "🍇", unit: "Unit 12" },
    { en: "cake", vi: "bánh ngọt", emoji: "🎂", unit: "Unit 12" },
    { en: "table", vi: "cái bàn", emoji: "🪑", unit: "Unit 12" },
    { en: "window", vi: "cửa sổ", emoji: "🪟", unit: "Unit 14" },
    { en: "shoes", vi: "đôi giày", emoji: "👟", unit: "Unit 15" },
    { en: "shirts", vi: "áo sơ mi", emoji: "👕", unit: "Unit 15" },
    { en: "tent", vi: "cái lều", emoji: "⛺", unit: "Unit 16" },
    { en: "teapot", vi: "ấm trà", emoji: "🫖", unit: "Unit 16" },
  ];

  function genDynamicVocab(pool, diff) {
    const picked = shuffle(pool).slice(0, 4);
    const target = picked[0];
    if (diff === "easy" || Math.random() < 0.5) {
      return buildShuffledQuestion({
        prompt: `Từ tiếng Anh "${target.en}" có nghĩa là gì?`,
        svg: renderVocabSVG(target.emoji, target.en, "#EFF6FF", "#93C5FD"),
        speakEn: target.en,
        options: [target.vi, picked[1].vi, picked[2].vi, picked[3].vi],
        correctIndex: 0,
        explanation: `"${target.en}" (${target.unit}) nghĩa là "${target.vi}".`,
      });
    } else {
      return buildShuffledQuestion({
        prompt: `Hình ảnh "${target.vi}" trong tiếng Anh là từ nào?`,
        svg: renderVocabSVG(target.emoji, target.vi, "#FFFBEB", "#FCD34D"),
        speakEn: target.en,
        options: [target.en, picked[1].en, picked[2].en, picked[3].en],
        correctIndex: 0,
        explanation: `"${target.vi}" trong tiếng Anh là "${target.en}" (${target.unit}).`,
      });
    }
  }

  // ===== UNITS 1-4 (HK1) =====
  const TOPIC1_BANK = {
    easy: [
      {
        prompt: "Điền chữ cái còn thiếu: \"p_zza\" (bánh pi-za)",
        svg: renderVocabSVG("🍕", "p _ z z a", "#FFFBEB", "#FCD34D"),
        speakEn: "pizza",
        options: ["i (pizza)", "a (pazza)", "e (pezza)", "o (pozza)"],
        correctIndex: 0,
        explanation: "Viết đúng là \"pizza\" (Unit 1).",
      },
      {
        prompt: "Điền chữ cái còn thiếu: \"k_te\" (con diều)",
        svg: renderVocabSVG("🪁", "k _ t e", "#EFF6FF", "#93C5FD"),
        speakEn: "kite",
        options: ["i (kite)", "a (kate)", "e (kete)", "o (kote)"],
        correctIndex: 0,
        explanation: "Viết đúng là \"kite\" (Unit 2).",
      },
      {
        prompt: "Câu \"I like popcorn.\" có nghĩa là gì?",
        speakEn: "I like popcorn.",
        options: ["Tôi thích bắp rang bơ.", "Tôi thích bánh mì.", "Tôi có một chiếc xe đạp.", "Tôi đang ở bãi biển."],
        correctIndex: 0,
        explanation: "\"like\" = thích, \"popcorn\" = bắp rang bơ.",
      },
    ],
    normal: [
      {
        prompt: "Chọn câu đúng để nói \"Tôi có thể nhìn thấy dòng sông.\":",
        speakEn: "I can see the river.",
        options: [
          "I can see the river.",
          "I can see the rainbow.",
          "I like the road.",
          "This is my bike.",
        ],
        correctIndex: 0,
        explanation: "\"I can see the river.\" = Tôi có thể nhìn thấy dòng sông (Unit 4).",
      },
      {
        prompt: "Hoàn thành câu: \"He is flying a ...\" (Cậu ấy đang thả diều)",
        speakEn: "He is flying a kite.",
        options: ["kite", "bike", "kitten", "sand"],
        correctIndex: 0,
        explanation: "\"flying a kite\" = đang thả diều (Unit 2).",
      },
      {
        prompt: "Từ nào bắt đầu bằng âm /s/ trong các từ sau?",
        options: ["seaside", "bike", "popcorn", "rainbow"],
        correctIndex: 0,
        explanation: "\"seaside\" (bãi biển) bắt đầu bằng chữ \"s\".",
      },
    ],
    hard: [
      {
        prompt: "Sắp xếp các từ thành câu đúng: \"can / I / rainbow / see / a\"",
        speakEn: "I can see a rainbow.",
        options: [
          "I can see a rainbow.",
          "I see can a rainbow.",
          "A rainbow can I see.",
          "Can I see a rainbow.",
        ],
        correctIndex: 0,
        explanation: "Câu kể đúng là: \"I can see a rainbow.\" (Tôi có thể thấy một cầu vồng).",
      },
      {
        prompt: "Chọn từ khác nhóm với các từ còn lại: \"pizza, pasta, popcorn, river\"",
        options: ["river", "pizza", "pasta", "popcorn"],
        correctIndex: 0,
        explanation: "\"river\" (dòng sông) là cảnh vật thiên nhiên; 3 từ kia là đồ ăn.",
      },
      {
        prompt: "Câu hỏi \"What can you see?\" dùng để hỏi điều gì?",
        speakEn: "What can you see?",
        options: [
          "Bạn có thể nhìn thấy gì?",
          "Bạn thích ăn gì?",
          "Bạn bao nhiêu tuổi?",
          "Bạn sống ở đâu?",
        ],
        correctIndex: 0,
        explanation: "\"What can you see?\" = Bạn có thể nhìn thấy gì?",
      },
    ],
  };

  // ===== UNITS 5-8 (HK1) =====
  const TOPIC2_BANK = {
    easy: [
      {
        prompt: "Từ \"square\" trong Unit 5 (In the classroom) nghĩa là gì?",
        svg: renderVocabSVG("🟦", "square", "#EFF6FF", "#93C5FD"),
        speakEn: "square",
        options: ["Hình vuông", "Hình tròn", "Hình tam giác", "Ngôi sao"],
        correctIndex: 0,
        explanation: "\"square\" nghĩa là hình vuông.",
      },
      {
        prompt: "Câu \"Pass me the jam, please.\" nghĩa là gì?",
        speakEn: "Pass me the jam, please.",
        options: [
          "Làm ơn đưa giúp mình lọ mứt.",
          "Làm ơn mở cửa sổ.",
          "Tôi thích uống nước ép.",
          "Đây là con cáo.",
        ],
        correctIndex: 0,
        explanation: "\"Pass me the ..., please.\" = Làm ơn đưa giúp mình... (Unit 7).",
      },
      {
        prompt: "Từ \"village\" (Unit 8) có nghĩa là gì?",
        speakEn: "village",
        options: ["Ngôi làng", "Phòng học", "Nhà bếp", "Nông trại"],
        correctIndex: 0,
        explanation: "\"village\" nghĩa là ngôi làng.",
      },
    ],
    normal: [
      {
        prompt: "Chọn câu trả lời đúng khi bạn nhờ: \"Pass me the juice, please.\"",
        speakEn: "Here you are.",
        options: ["Here you are.", "Goodbye!", "I'm eight.", "Yes, I do."],
        correctIndex: 0,
        explanation: "Khi đưa đồ cho ai, ta nói \"Here you are.\" (Của bạn đây).",
      },
      {
        prompt: "Điền từ thích hợp: \"Is there a fox?\" - \"Yes, there ...\"",
        speakEn: "Yes, there is.",
        options: ["is", "are", "am", "do"],
        correctIndex: 0,
        explanation: "Câu hỏi \"Is there...?\" trả lời khẳng định là \"Yes, there is.\".",
      },
      {
        prompt: "Từ nào chứa chữ cái \"q\" (Unit 5)?",
        options: ["question", "kitchen", "village", "box"],
        correctIndex: 0,
        explanation: "\"question\" (câu hỏi) bắt đầu bằng chữ \"q\".",
      },
    ],
    hard: [
      {
        prompt: "Sắp xếp thành câu đúng: \"is / There / a / box / on / the / table\"",
        speakEn: "There is a box on the table.",
        options: [
          "There is a box on the table.",
          "There a box is on the table.",
          "Is there a box on the table.",
          "On the table a box is there.",
        ],
        correctIndex: 0,
        explanation: "Cấu trúc: \"There is + a/an + danh từ + vị trí\": \"There is a box on the table.\".",
      },
      {
        prompt: "Chọn câu hỏi đúng cho câu trả lời: \"He's drawing a square.\"",
        speakEn: "What is he doing?",
        options: [
          "What is he doing?",
          "What is his name?",
          "Where is the box?",
          "How old is he?",
        ],
        correctIndex: 0,
        explanation: "Hỏi bạn nam đang làm gì dùng \"What is he doing?\".",
      },
      {
        prompt: "Từ nào khác nhóm: \"jam, jelly, juice, village\"?",
        options: ["village", "jam", "jelly", "juice"],
        correctIndex: 0,
        explanation: "\"village\" là địa điểm (ngôi làng); 3 từ kia là đồ ăn/thức uống.",
      },
    ],
  };

  // ===== UNITS 9-12 (HK2) =====
  const TOPIC3_BANK = {
    easy: [
      {
        prompt: "Trong sở thú (Unit 10 - At the zoo), từ \"zebra\" là con vật nào?",
        svg: renderVocabSVG("🦓", "zebra", "#F0FDF4", "#86EFAC"),
        speakEn: "zebra",
        options: ["Con ngựa vằn", "Con voi", "Con khỉ", "Con hổ"],
        correctIndex: 0,
        explanation: "\"zebra\" là con ngựa vằn.",
      },
      {
        prompt: "Từ \"grapes\" (Unit 12 - At the café) có nghĩa là gì?",
        svg: renderVocabSVG("🍇", "grapes", "#F5F3FF", "#C4B5FD"),
        speakEn: "grapes",
        options: ["Quả nho", "Quả táo", "Bánh ngọt", "Sữa chua"],
        correctIndex: 0,
        explanation: "\"grapes\" là quả nho.",
      },
      {
        prompt: "Câu \"Do you like yogurt?\" nghĩa là gì?",
        speakEn: "Do you like yogurt?",
        options: [
          "Bạn có thích sữa chua không?",
          "Bạn có một con quay không?",
          "Bạn đang ở sở thú à?",
          "Cái bàn ở đâu?",
        ],
        correctIndex: 0,
        explanation: "\"yogurt\" = sữa chua.",
      },
    ],
    normal: [
      {
        prompt: "Trả lời câu hỏi: \"Do you like grapes?\" (Nếu thích):",
        speakEn: "Yes, I do.",
        options: ["Yes, I do.", "No, it isn't.", "Yes, there is.", "I'm fine."],
        correctIndex: 0,
        explanation: "Câu hỏi \"Do you like...?\" trả lời đồng ý là \"Yes, I do.\".",
      },
      {
        prompt: "Hoàn thành câu: \"They are ... bikes.\" (Họ đang đi xe đạp - Unit 11)",
        speakEn: "They are riding bikes.",
        options: ["riding", "sliding", "driving", "eating"],
        correctIndex: 0,
        explanation: "\"riding bikes\" = đang đi/đạp xe đạp.",
      },
      {
        prompt: "Từ \"sliding\" (Unit 11 - In the playground) chỉ hoạt động gì?",
        speakEn: "sliding",
        options: ["Chơi cầu trượt", "Lái ô tô", "Ăn bánh", "Uống nước"],
        correctIndex: 0,
        explanation: "\"sliding\" = trượt cầu trượt.",
      },
    ],
    hard: [
      {
        prompt: "Sắp xếp thành câu đúng: \"the / zebu / Look / at\"",
        speakEn: "Look at the zebu.",
        options: [
          "Look at the zebu.",
          "At the zebu look.",
          "The zebu look at.",
          "Look the at zebu.",
        ],
        correctIndex: 0,
        explanation: "\"Look at + ...\" = Hãy nhìn kìa: \"Look at the zebu.\".",
      },
      {
        prompt: "Chọn câu đúng ngữ pháp:",
        speakEn: "The cake is on the table.",
        options: [
          "The cake is on the table.",
          "The cake are on the table.",
          "Cake the is on table.",
          "Is the cake on table.",
        ],
        correctIndex: 0,
        explanation: "\"The cake\" là số ít nên dùng động từ \"is\".",
      },
    ],
  };

  // ===== UNITS 13-16 (HK2) =====
  const TOPIC4_BANK = {
    easy: [
      {
        prompt: "Số \"fifteen\" (Unit 13 - In the maths class) là số mấy?",
        speakEn: "fifteen",
        options: ["15", "14", "16", "50"],
        correctIndex: 0,
        explanation: "\"fifteen\" là số 15.",
      },
      {
        prompt: "Số \"twelve\" là số mấy?",
        speakEn: "twelve",
        options: ["12", "11", "13", "20"],
        correctIndex: 0,
        explanation: "eleven = 11, twelve = 12, thirteen = 13.",
      },
      {
        prompt: "Từ \"shoes\" (Unit 15 - In the clothes shop) nghĩa là gì?",
        svg: renderVocabSVG("👟", "shoes", "#EFF6FF", "#93C5FD"),
        speakEn: "shoes",
        options: ["Đôi giày", "Cái mũ", "Cái lều", "Cửa sổ"],
        correctIndex: 0,
        explanation: "\"shoes\" là đôi giày.",
      },
    ],
    normal: [
      {
        prompt: "Phép tính tiếng Anh: \"Ten plus five is ...\" kết quả là số nào?",
        speakEn: "Ten plus five is fifteen.",
        options: ["fifteen (15)", "twelve (12)", "thirteen (13)", "fourteen (14)"],
        correctIndex: 0,
        explanation: "10 + 5 = 15 (fifteen).",
      },
      {
        prompt: "Câu \"How many shirts can you see?\" hỏi về điều gì?",
        speakEn: "How many shirts can you see?",
        options: [
          "Bạn nhìn thấy bao nhiêu chiếc áo sơ mi?",
          "Chiếc áo sơ mi màu gì?",
          "Áo sơ mi ở đâu?",
          "Bạn có thích áo sơ mi không?",
        ],
        correctIndex: 0,
        explanation: "\"How many ...?\" dùng để hỏi số lượng (bao nhiêu).",
      },
      {
        prompt: "Từ \"tent\" trong Unit 16 (At the campsite) nghĩa là gì?",
        svg: renderVocabSVG("⛺", "tent", "#ECFDF5", "#6EE7B7"),
        speakEn: "tent",
        options: ["Cái lều cắm trại", "Cái chăn", "Ấm pha trà", "Cái bàn"],
        correctIndex: 0,
        explanation: "\"tent\" là cái lều.",
      },
    ],
    hard: [
      {
        prompt: "Số nào dưới đây viết ĐÚNG chính tả tiếng Anh?",
        options: ["fourteen (14)", "forteen (14)", "fiveteen (15)", "twelf (12)"],
        correctIndex: 0,
        explanation: "14 viết đúng là \"fourteen\" (15 là fifteen, 12 là twelve).",
      },
      {
        prompt: "Sắp xếp thành câu đúng: \"near / The / tent / is / the / river\"",
        speakEn: "The tent is near the river.",
        options: [
          "The tent is near the river.",
          "Near the river is tent the.",
          "The tent near is the river.",
          "Is the tent near the river.",
        ],
        correctIndex: 0,
        explanation: "\"The tent is near the river.\" = Cái lều ở gần dòng sông.",
      },
    ],
  };

  function pickFromBank(bank, diff, vocabPool) {
    if (Math.random() < 0.45) {
      return genDynamicVocab(vocabPool, diff);
    }
    const all = [
      ...(bank[diff] || []),
      ...(bank.normal || []),
      ...(bank.easy || []),
      ...(bank.hard || []),
    ];
    const fresh = all.filter((it) => !recentKeys.has(it.prompt));
    const pool = fresh.length > 0 ? fresh : bank[diff] || bank.normal;
    const chosen = pick(pool);
    rememberKey(chosen.prompt);
    return buildShuffledQuestion(chosen);
  }

  const TOPICS = [
    {
      id: "hk1-u1-4",
      semester: 1,
      icon: "🎂",
      color: "#2563EB",
      title: "Units 1–4 (Birthday, Backyard, Seaside, Countryside)",
      desc: "Từ vựng pizza, popcorn, bike, kite, sea, rainbow, river và mẫu câu I can see...",
      generate: (d) => pickFromBank(TOPIC1_BANK, d, VOCAB_HK1.slice(0, 12)),
    },
    {
      id: "hk1-u5-8",
      semester: 1,
      icon: "🏫",
      color: "#059669",
      title: "Units 5–8 (Classroom, Farm, Kitchen, Village)",
      desc: "Từ vựng square, fox, box, jam, juice, village và câu Pass me..., Is there...",
      generate: (d) => pickFromBank(TOPIC2_BANK, d, VOCAB_HK1.slice(12)),
    },
    {
      id: "hk1-on-thi",
      semester: 1,
      icon: "🎯",
      color: "#EA580C",
      title: "Đề ôn thi Học kỳ 1 (Tổng hợp Units 1–8)",
      desc: "Tổng hợp từ vựng, chính tả, sắp xếp câu và mẫu câu trọng tâm HK1 (có phát âm).",
      generate: (d) => pickFromBank(TOPIC1_BANK, d, VOCAB_HK1),
    },
    {
      id: "hk2-u9-12",
      semester: 2,
      icon: "🦓",
      color: "#7C3AED",
      title: "Units 9–12 (Grocery, Zoo, Playground, Café)",
      desc: "Từ vựng yogurt, zebra, sliding, riding, grapes, cake và câu Do you like...?",
      generate: (d) => pickFromBank(TOPIC3_BANK, d, VOCAB_HK2.slice(0, 7)),
    },
    {
      id: "hk2-u13-16",
      semester: 2,
      icon: "⛺",
      color: "#D97706",
      title: "Units 13–16 (Maths, Home, Clothes, Campsite)",
      desc: "Số đếm 11–20, đồ vật ở nhà, quần áo, cắm trại và câu hỏi How many...?",
      generate: (d) => pickFromBank(TOPIC4_BANK, d, VOCAB_HK2.slice(7)),
    },
  ];

  function getTopicById(id) {
    return TOPICS.find((t) => t.id === id);
  }

  function generatePracticeSet(topicId, count = 10, difficulty = "normal") {
    if (topicId === "hk1-on-thi") {
      return generateExamSet(1, difficulty);
    }
    const topic = getTopicById(topicId);
    if (!topic) return [];
    const seen = new Set();
    const result = [];
    let guard = 0;

    while (result.length < count && guard < 180) {
      guard++;
      const q = topic.generate(difficulty);
      if (!seen.has(q.prompt) && (guard > 80 || !recentKeys.has(q.prompt))) {
        seen.add(q.prompt);
        rememberKey(q.prompt);
        result.push({
          ...q,
          topicTitle: topic.title,
        });
      }
    }
    return result;
  }

  function generateExamSet(semester, difficulty = "normal") {
    const plan =
      semester === 1
        ? [
            "hk1-u1-4",
            "hk1-u1-4",
            "hk1-u1-4",
            "hk1-u1-4",
            "hk1-u1-4",
            "hk1-u5-8",
            "hk1-u5-8",
            "hk1-u5-8",
            "hk1-u5-8",
            "hk1-u5-8",
          ]
        : [
            "hk2-u9-12",
            "hk2-u9-12",
            "hk2-u9-12",
            "hk2-u13-16",
            "hk2-u13-16",
            "hk2-u13-16",
            "hk1-u1-4",
            "hk1-u1-4",
            "hk1-u5-8",
            "hk1-u5-8",
          ];

    const seen = new Set();
    const questions = [];
    for (const tid of plan) {
      const topic = getTopicById(tid);
      let q = topic.generate(difficulty);
      let tries = 0;
      while ((seen.has(q.prompt) || (tries < 15 && recentKeys.has(q.prompt))) && tries < 25) {
        q = topic.generate(difficulty);
        tries++;
      }
      seen.add(q.prompt);
      rememberKey(q.prompt);
      questions.push({
        ...q,
        topicTitle: topic.title,
      });
    }
    return questions;
  }

  return {
    TOPICS,
    getTopicById,
    generatePracticeSet,
    generateExamSet,
  };
})();
