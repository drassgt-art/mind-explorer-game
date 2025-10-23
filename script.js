// Data untuk game
const gameData = {
    personality: {
        title: "Uji Kepribadian",
        questions: [
            {
                question: "Di pesta sosial, Anda cenderung:",
                options: [
                    "Berinteraksi dengan banyak orang, termasuk orang asing",
                    "Berbicara dengan beberapa orang yang sudah Anda kenal"
                ],
                dimension: "EI"
            },
            {
                question: "Ketika belajar hal baru, Anda lebih suka:",
                options: [
                    "Langsung praktik dan mencoba-coba",
                    "Membaca petunjuk dan teori terlebih dahulu"
                ],
                dimension: "SN"
            },
            {
                question: "Dalam mengambil keputusan penting, Anda lebih mengandalkan:",
                options: [
                    "Fakta dan data yang objektif",
                    "Nilai-nilai pribadi dan perasaan"
                ],
                dimension: "TF"
            },
            {
                question: "Untuk acara liburan, Anda biasanya:",
                options: [
                    "Merencanakan detail itinerary jauh-jauh hari",
                    "Spontan memutuskan saat hari H tiba"
                ],
                dimension: "JP"
            },
            {
                question: "Di tempat kerja, Anda lebih produktif ketika:",
                options: [
                    "Bekerja dalam tim dan berdiskusi",
                    "Bekerja sendiri dengan fokus penuh"
                ],
                dimension: "EI"
            },
            {
                question: "Ketika memecahkan masalah, Anda biasanya:",
                options: [
                    "Mencari solusi kreatif dan inovatif",
                    "Menggunakan cara yang sudah terbukti berhasil"
                ],
                dimension: "SN"
            },
            {
                question: "Ketika teman curhat tentang masalahnya, Anda cenderung:",
                options: [
                    "Memberikan saran solusi praktis",
                    "Mendengarkan dan memberikan dukungan emosional"
                ],
                dimension: "TF"
            },
            {
                question: "Dalam menyelesaikan tugas, Anda:",
                options: [
                    "Menyelesaikan tepat waktu sesuai deadline",
                    "Bekerja lebih baik di bawah tekanan deadline"
                ],
                dimension: "JP"
            }
        ],
        results: {
            "INTJ": "Anda adalah seorang Arsitek - Visioner dengan pikiran strategis dan rencana untuk segala sesuatu.",
            "INTP": "Anda adalah seorang Pemikir Logis - Inovator yang terobsesi dengan penjelasan teoretis.",
            "ENTJ": "Anda adalah seorang Komandan - Pemimpin yang berani, imajinatif, dan berkeinginan kuat.",
            "ENTP": "Anda adalah seorang Debat - Inovatif, cerdas, dan senang dengan tantangan intelektual.",
            "INFJ": "Anda adalah seorang Advokat - Idealistik dengan keyakinan kuat yang menerapkan visi mereka untuk kebaikan bersama.",
            "INFP": "Anda adalah seorang Mediator - Puitis, baik hati, dan altruistik, selalu ingin membantu tujuan yang baik.",
            "ENFJ": "Anda adalah seorang Protagonis - Pemimpin karismatik dan inspiratif, mampu memikat pendengar mereka.",
            "ENFP": "Anda adalah seorang Aktivis - Antusias, kreatif, dan sosial, hidup dengan energi positif.",
            "ISTJ": "Anda adalah seorang Pengawas - Individu praktis dan berfakta, yang dapat diandalkan.",
            "ISFJ": "Anda adalah seorang Pembela - Pelindung yang sangat dedikasi dan hangat.",
            "ESTJ": "Anda adalah seorang Eksekutif - Administrator yang luar biasa, dalam mengelola hal-hal atau orang.",
            "ESFJ": "Anda adalah seorang Konsul - Sosial populer, selalu ingin membantu.",
            "ISTP": "Anda adalah seorang Virtuoso - Eksperimen yang berani dan praktis, menguasai semua jenis alat.",
            "ISFP": "Anda adalah seorang Petualang - Seniman fleksibel dan menawan, selalu siap untuk menjelajahi dan mengalami sesuatu yang baru.",
            "ESTP": "Anda adalah seorang Pengusaha - Cerdas, energik, dan sangat perseptif, benar-benar menikmati hidup di tepi.",
            "ESFP": "Anda adalah seorang Penghibur - Spontan, energik, dan antusias - hidup tidak pernah membosankan di sekitar Anda."
        }
    },
    stress: {
        title: "Manajemen Stres",
        questions: [
            {
                question: "Anda memiliki tenggat waktu pekerjaan yang ketat dan merasa kewalahan. Apa yang akan Anda lakukan?",
                options: [
                    "Mencoba menyelesaikan semuanya sendiri tanpa istirahat",
                    "Memecah tugas menjadi bagian kecil dan mengambil istirahat singkat",
                    "Menghindari pekerjaan dan menunda-nunda",
                    "Meminta bantuan rekan atau atasan"
                ]
            },
            {
                question: "Anda mengalami konflik dengan teman dekat. Bagaimana Anda menanganinya?",
                options: [
                    "Menghindari teman tersebut untuk sementara waktu",
                    "Langsung menghadapi dan membicarakan masalahnya",
                    "Mencari distraksi dengan aktivitas lain",
                    "Mencari nasihat dari orang ketiga yang netral"
                ]
            },
            {
                question: "Anda merasa cemas tentang presentasi penting besok. Apa strategi Anda?",
                options: [
                    "Berlatih berulang-ulang sampai larut malam",
                    "Melakukan relaksasi dan visualisasi positif",
                    "Mencari informasi tambahan yang tidak diperlukan",
                    "Menerima bahwa kegugupan adalah normal dan mempersiapkan yang terbaik"
                ]
            },
            {
                question: "Beban kerja Anda semakin menumpuk. Bagaimana reaksi Anda?",
                options: [
                    "Tetap bekerja lembur tanpa keluhan",
                    "Membuat prioritas dan berkomunikasi dengan atasan",
                    "Merasa putus asa dan produktivitas menurun",
                    "Mencari cara untuk delegasi tugas"
                ]
            },
            {
                question: "Ketika menghadapi kritik yang tidak konstruktif, Anda:",
                options: [
                    "Marah dan membalas kritik",
                    "Mengambil sisi positif dan mengabaikan yang negatif",
                    "Terlalu memikirkannya hingga stres",
                    "Meminta klarifikasi dan feedback yang lebih spesifik"
                ]
            },
            {
                question: "Di tengah kesibukan, bagaimana Anda menjaga keseimbangan hidup?",
                options: [
                    "Tidak punya waktu untuk kehidupan pribadi",
                    "Menjadwalkan waktu untuk diri sendiri dan hobi",
                    "Hanya istirahat ketika sudah kelelahan",
                    "Mencari support system dari keluarga/teman"
                ]
            }
        ],
        techniques: [
            "Teknik Pernapasan Dalam: Tarik napas dalam melalui hidung selama 4 hitungan, tahan selama 7 hitungan, dan buang napas melalui mulut selama 8 hitungan.",
            "Mindfulness: Fokus pada saat ini tanpa penilaian. Perhatikan sensasi fisik, pernapasan, dan lingkungan sekitar.",
            "Pemecahan Masalah Sistematis: Identifikasi masalah, kumpulkan informasi, buat daftar solusi, evaluasi, dan pilih yang terbaik.",
            "Manajemen Waktu: Prioritaskan tugas menggunakan matriks Eisenhower (penting/mendesak vs tidak).",
            "Olahraga Teratur: Aktivitas fisik melepaskan endorfin yang meningkatkan mood dan mengurangi stres.",
            "Jaringan Dukungan Sosial: Berbagi perasaan dengan orang terpercaya dapat meringankan beban emosional.",
            "Time Out: Ambil jeda sejenak dari situasi stres untuk mendapatkan perspektif baru.",
            "Positive Self-Talk: Ganti pikiran negatif dengan afirmasi positif yang membangun."
        ]
    },
    emotion: {
        title: "Pengenalan Emosi",
        questions: [
            {
                emotion: "Bahagia",
                description: "Ekspresi kebahagiaan biasanya ditandai dengan senyuman, mata yang berbinar, dan kerutan di sekitar mata."
            },
            {
                emotion: "Sedih",
                description: "Ekspresi kesedihan ditandai dengan sudut mulut yang turun, alis yang bertemu, dan seringkali air mata."
            },
            {
                emotion: "Marah",
                description: "Ekspresi kemarahan meliputi alis yang turun dan bertemu, mata yang membelalak, dan mulut yang terkunci rapat atau terbuka."
            },
            {
                emotion: "Takut",
                description: "Ekspresi ketakutan ditandai dengan mata yang melebar, alis yang terangkat dan bertemu, dan mulut yang terbuka."
            },
            {
                emotion: "Terkejut",
                description: "Ekspresi keterkejutan meliputi alis yang terangkat, mata yang melebar, dan mulut yang terbuka membentuk O."
            },
            {
                emotion: "Jijik",
                description: "Ekspresi kejijikan ditandai dengan hidung yang mengerut, bibir atas yang terangkat, dan alis yang turun."
            },
            {
                emotion: "Bangga",
                description: "Ekspresi kebanggaan ditunjukkan dengan dada yang membusung, senyuman percaya diri, dan tatapan tegas."
            },
            {
                emotion: "Malu",
                description: "Ekspresi rasa malu biasanya disertai pipi memerah, menundukkan kepala, dan menghindari kontak mata."
            }
        ]
    },
    perception: {
        title: "Tes Persepsi Visual",
        questions: [
            {
                type: "illusion",
                question: "Garis manakah yang lebih panjang?",
                description: `<div class="illusion-container">
                    <div style="display: flex; justify-content: center; align-items: center; gap: 50px; margin: 20px 0;">
                        <div style="text-align: center;">
                            <div style="width: 2px; height: 150px; background: #4e54c8; margin: 0 auto;"></div>
                            <p style="margin-top: 10px;">Garis A</p>
                        </div>
                        <div style="text-align: center;">
                            <div style="width: 2px; height: 150px; background: #ff6b6b; margin: 0 auto;"></div>
                            <p style="margin-top: 10px;">Garis B</p>
                        </div>
                    </div>
                    <p><em>Kedua garis sebenarnya sama panjang!</em></p>
                </div>`,
                options: ["Garis A lebih panjang", "Garis B lebih panjang", "Kedua garis sama panjang"],
                correct: 2
            },
            {
                type: "shape",
                question: "Bentuk manakah yang berbeda?",
                description: `<div class="shape-comparison">
                    <div class="shape-box">▲</div>
                    <div class="shape-box">●</div>
                    <div class="shape-box">■</div>
                    <div class="shape-box">▲</div>
                </div>`,
                options: ["Bentuk pertama", "Bentuk kedua", "Bentuk ketiga", "Bentuk keempat"],
                correct: 1
            },
            {
                type: "rotation",
                question: "Jika bentuk ini diputar 90 derajat searah jarum jam, seperti apa hasilnya?",
                description: `<div class="illusion-container">
                    <div style="font-size: 3em; margin: 20px 0;">▶</div>
                    <p>Perhatikan arah panah!</p>
                </div>`,
                options: ["◀", "▼", "▶", "▲"],
                correct: 1
            },
            {
                type: "color",
                question: "Warna manakah yang paling kontras dengan latar belakang?",
                description: `<div class="color-grid">
                    <div class="color-item" style="background: #ff6b6b;">A</div>
                    <div class="color-item" style="background: #51cf66;">B</div>
                    <div class="color-item" style="background: #fcc419;">C</div>
                    <div class="color-item" style="background: #4e54c8;">D</div>
                </div>`,
                options: ["A - Merah", "B - Hijau", "C - Kuning", "D - Biru"],
                correct: 2
            },
            {
                type: "pattern",
                question: "Pola manakah yang melanjutkan urutan ini?",
                description: `<div style="text-align: center; font-size: 2em; margin: 20px 0;">
                    ▲ ● ■ ▲ ● ■ ▲ ● ?
                </div>`,
                options: ["▲", "●", "■", "♦"],
                correct: 2
            }
        ]
    }
};

// Data level game memori
const memoryLevels = {
    1: {
        name: "Memory Recall - Benda",
        type: "recall",
        items: ["Buku", "Pensil", "Gelas", "Telepon", "Kunci", "Topi", "Jam", "Sendok"],
        sequenceLength: 3,
        timeLimit: 10,
        description: "Hafalkan urutan benda-benda berikut"
    },
    2: {
        name: "Memory Recall - Buah", 
        type: "recall",
        items: ["Apel", "Pisang", "Jeruk", "Anggur", "Mangga", "Stroberi", "Semangka", "Nanas"],
        sequenceLength: 4,
        timeLimit: 8,
        description: "Hafalkan urutan buah-buahan berikut"
    },
    3: {
        name: "Menghafal Angka",
        type: "numbers",
        sequenceLength: 5,
        numberRange: [1, 9],
        timeLimit: 7,
        description: "Hafalkan urutan angka berikut"
    },
    4: {
        name: "Mengenali Pola - Matematika",
        type: "pattern",
        patternType: "math",
        sequenceLength: 6,
        timeLimit: 15,
        description: "Identifikasi pola matematika dalam urutan angka"
    },
    5: {
        name: "Mengenali Pola - Geometri", 
        type: "pattern",
        patternType: "shapes",
        sequenceLength: 5,
        timeLimit: 12,
        description: "Identifikasi pola dalam urutan bentuk"
    },
    6: {
        name: "Memory Kombinasi - Advanced",
        type: "mixed",
        sequenceLength: 7,
        timeLimit: 10,
        description: "Hafalkan kombinasi angka dan huruf"
    }
};

// Variabel state game
let currentGame = "";
let currentQuestion = 0;
let personalityScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
let stressScore = 0;
let emotionScore = 0;
let perceptionScore = 0;
let memoryScore = 0;
let memoryLevel = 1;
let memorySequence = [];
let userSequence = [];
let memoryGameActive = false;
let currentTimer = null;

// ========== FUNGSI UTAMA ==========
function showSection(sectionId) {
    document.querySelectorAll('.game-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    if (sectionId === 'main-menu') {
        resetGameState();
    }
}

function startGame(gameType) {
    currentGame = gameType;
    currentQuestion = 0;
    
    if (gameType === 'personality') {
        personalityScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    } else if (gameType === 'stress') {
        stressScore = 0;
    } else if (gameType === 'emotion') {
        emotionScore = 0;
    } else if (gameType === 'perception') {
        perceptionScore = 0;
    } else if (gameType === 'memory') {
        memoryScore = 0;
        memoryLevel = 1;
        memorySequence = [];
        userSequence = [];
        memoryGameActive = false;
        if (currentTimer) clearInterval(currentTimer);
    }
    
    showSection(`${gameType}-game`);
    loadQuestion();
}

function loadQuestion() {
    if (currentGame === 'personality') {
        loadPersonalityQuestion();
    } else if (currentGame === 'stress') {
        loadStressQuestion();
    } else if (currentGame === 'emotion') {
        loadEmotionQuestion();
    } else if (currentGame === 'perception') {
        loadPerceptionQuestion();
    } else if (currentGame === 'memory') {
        loadMemoryGame();
    }
}

// ========== GAME KEPRIBADIAN ==========
function loadPersonalityQuestion() {
    const questionData = gameData.personality.questions[currentQuestion];
    document.getElementById('personality-question').textContent = questionData.question;
    
    const optionsContainer = document.getElementById('personality-options');
    optionsContainer.innerHTML = '';
    
    questionData.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.onclick = function() { selectPersonalityOption(this, index); };
        optionsContainer.appendChild(optionElement);
    });
    
    const progress = ((currentQuestion + 1) / gameData.personality.questions.length) * 100;
    document.getElementById('personality-progress').style.width = `${progress}%`;
    
    document.querySelectorAll('#personality-options .option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    document.getElementById('personality-next').disabled = true;
}

function selectPersonalityOption(element, value) {
    const container = element.parentNode;
    container.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    element.classList.add('selected');
    document.getElementById('personality-next').disabled = false;
    
    const questionData = gameData.personality.questions[currentQuestion];
    if (value === 0) {
        personalityScores[questionData.dimension[0]]++;
    } else {
        personalityScores[questionData.dimension[1]]++;
    }
}

function nextPersonalityQuestion() {
    currentQuestion++;
    
    if (currentQuestion < gameData.personality.questions.length) {
        loadPersonalityQuestion();
    } else {
        showPersonalityResult();
    }
}

// ========== GAME MANAJEMEN STRES ==========
function loadStressQuestion() {
    const questionData = gameData.stress.questions[currentQuestion];
    document.getElementById('stress-question').textContent = questionData.question;
    
    const optionsContainer = document.getElementById('stress-options');
    optionsContainer.innerHTML = '';
    
    questionData.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.onclick = function() { selectStressOption(this, index); };
        optionsContainer.appendChild(optionElement);
    });
    
    const progress = ((currentQuestion + 1) / gameData.stress.questions.length) * 100;
    document.getElementById('stress-progress').style.width = `${progress}%`;
    
    document.querySelectorAll('#stress-options .option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    document.getElementById('stress-next').disabled = true;
}

function selectStressOption(element, value) {
    const container = element.parentNode;
    container.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    element.classList.add('selected');
    document.getElementById('stress-next').disabled = false;
    
    if (value === 1 || value === 3) {
        stressScore += 2;
    } else if (value === 0) {
        stressScore += 1;
    }
}

function nextStressQuestion() {
    currentQuestion++;
    
    if (currentQuestion < gameData.stress.questions.length) {
        loadStressQuestion();
    } else {
        showStressResult();
    }
}

// ========== GAME PENGENALAN EMOSI ==========
function loadEmotionQuestion() {
    const questionData = gameData.emotion.questions[currentQuestion];
    document.getElementById('emotion-question').textContent = "Emosi apa yang digambarkan berikut?";
    
    const imageContainer = document.getElementById('emotion-image');
    imageContainer.innerHTML = `<div style="background: #f0f0f0; padding: 30px; border-radius: 10px; text-align: center; margin: 20px 0;">
        <p style="font-style: italic;">${questionData.description}</p>
    </div>`;
    
    const optionsContainer = document.getElementById('emotion-options');
    optionsContainer.innerHTML = '';
    
    const allEmotions = gameData.emotion.questions.map(q => q.emotion);
    shuffleArray(allEmotions);
    
    allEmotions.forEach(emotion => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = emotion;
        optionElement.onclick = function() { selectEmotionOption(this, emotion); };
        optionsContainer.appendChild(optionElement);
    });
    
    const progress = ((currentQuestion + 1) / gameData.emotion.questions.length) * 100;
    document.getElementById('emotion-progress').style.width = `${progress}%`;
    
    document.querySelectorAll('#emotion-options .option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    document.getElementById('emotion-next').disabled = true;
}

function selectEmotionOption(element, value) {
    const container = element.parentNode;
    container.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    element.classList.add('selected');
    document.getElementById('emotion-next').disabled = false;
    element.dataset.selectedEmotion = value;
}

function nextEmotionQuestion() {
    const selectedOption = document.querySelector('#emotion-options .option.selected');
    if (selectedOption) {
        const selectedEmotion = selectedOption.dataset.selectedEmotion;
        const correctEmotion = gameData.emotion.questions[currentQuestion].emotion;
        
        if (selectedEmotion === correctEmotion) {
            emotionScore++;
        }
    }
    
    currentQuestion++;
    
    if (currentQuestion < gameData.emotion.questions.length) {
        loadEmotionQuestion();
    } else {
        showEmotionResult();
    }
}

// ========== GAME PERSEPSI VISUAL ==========
function loadPerceptionQuestion() {
    const questionData = gameData.perception.questions[currentQuestion];
    document.getElementById('perception-question').textContent = questionData.question;
    
    const imageContainer = document.getElementById('perception-image');
    imageContainer.innerHTML = questionData.description;
    
    const optionsContainer = document.getElementById('perception-options');
    optionsContainer.innerHTML = '';
    
    questionData.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.onclick = function() { selectPerceptionOption(this, index); };
        optionsContainer.appendChild(optionElement);
    });
    
    const progress = ((currentQuestion + 1) / gameData.perception.questions.length) * 100;
    document.getElementById('perception-progress').style.width = `${progress}%`;
    
    document.querySelectorAll('#perception-options .option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    document.getElementById('perception-next').disabled = true;
}

function selectPerceptionOption(element, value) {
    const container = element.parentNode;
    container.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    element.classList.add('selected');
    document.getElementById('perception-next').disabled = false;
    element.dataset.selectedAnswer = value;
}

function nextPerceptionQuestion() {
    const selectedOption = document.querySelector('#perception-options .option.selected');
    if (selectedOption) {
        const selectedAnswer = parseInt(selectedOption.dataset.selectedAnswer);
        const correctAnswer = gameData.perception.questions[currentQuestion].correct;
        
        if (selectedAnswer === correctAnswer) {
            perceptionScore++;
        }
    }
    
    currentQuestion++;
    
    if (currentQuestion < gameData.perception.questions.length) {
        loadPerceptionQuestion();
    } else {
        showPerceptionResult();
    }
}

// ========== GAME MEMORY ==========
function loadMemoryGame() {
    const currentLevel = memoryLevels[memoryLevel];
    document.getElementById('memory-instruction').textContent = "Klik 'Mulai' untuk memulai tes memori!";
    document.getElementById('memory-sequence').innerHTML = '';
    document.getElementById('memory-options').innerHTML = '';
    document.getElementById('memory-level').textContent = memoryLevel;
    document.getElementById('memory-score').textContent = memoryScore;
    
    document.getElementById('memory-level-info').innerHTML = `
        <strong>Level ${memoryLevel}: ${currentLevel.name}</strong><br>
        <small>${currentLevel.description}</small>
    `;
    
    document.getElementById('memory-start').style.display = 'block';
    document.getElementById('memory-start').textContent = 'Mulai';
    document.getElementById('memory-start').onclick = startMemoryGame;
}

function startMemoryGame() {
    memoryGameActive = true;
    document.getElementById('memory-start').style.display = 'none';
    
    const currentLevel = memoryLevels[memoryLevel];
    
    if (currentLevel.type === "recall") {
        memorySequence = generateWordSequence(currentLevel.sequenceLength, currentLevel.items);
    } else if (currentLevel.type === "numbers") {
        memorySequence = generateNumberSequence(currentLevel.sequenceLength, currentLevel.numberRange);
    } else if (currentLevel.type === "pattern") {
        memorySequence = generatePatternSequence(currentLevel.sequenceLength, currentLevel.patternType);
    } else if (currentLevel.type === "mixed") {
        memorySequence = generateMixedSequence(currentLevel.sequenceLength);
    }
    
    userSequence = [];
    displayMemorySequence(currentLevel);
}

function generateWordSequence(length, wordList) {
    const sequence = [];
    for (let i = 0; i < length; i++) {
        sequence.push(wordList[Math.floor(Math.random() * wordList.length)]);
    }
    return sequence;
}

function generateNumberSequence(length, range) {
    const sequence = [];
    for (let i = 0; i < length; i++) {
        sequence.push(Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0]);
    }
    return sequence;
}

function generatePatternSequence(length, patternType) {
    if (patternType === "math") {
        return generateMathPattern(length);
    } else {
        return generateShapePattern(length);
    }
}

function generateMathPattern(length) {
    const patterns = [
        { type: "arithmetic", start: Math.floor(Math.random() * 10) + 1, diff: Math.floor(Math.random() * 5) + 1 },
        { type: "geometric", start: Math.floor(Math.random() * 5) + 1, ratio: Math.floor(Math.random() * 3) + 2 },
        { type: "fibonacci", start1: 1, start2: 1 }
    ];
    
    const pattern = patterns[Math.floor(Math.random() * patterns.length)];
    const sequence = [];
    
    if (pattern.type === "arithmetic") {
        for (let i = 0; i < length; i++) {
            sequence.push(pattern.start + (i * pattern.diff));
        }
    } else if (pattern.type === "geometric") {
        for (let i = 0; i < length; i++) {
            sequence.push(pattern.start * Math.pow(pattern.ratio, i));
        }
    } else if (pattern.type === "fibonacci") {
        sequence.push(1, 1);
        for (let i = 2; i < length; i++) {
            sequence.push(sequence[i-1] + sequence[i-2]);
        }
    }
    
    return { sequence, pattern, type: "math" };
}

function generateShapePattern(length) {
    const shapes = ["▲", "●", "■", "★", "♦"];
    const patterns = [
        { type: "alternating", pattern: [0, 1] },
        { type: "repeating", pattern: [0, 1, 2] },
        { type: "growing", pattern: [0, 0, 1, 0, 1, 2] }
    ];
    
    const pattern = patterns[Math.floor(Math.random() * patterns.length)];
    const sequence = [];
    
    for (let i = 0; i < length; i++) {
        const patternIndex = i % pattern.pattern.length;
        sequence.push(shapes[pattern.pattern[patternIndex]]);
    }
    
    return { sequence, pattern, type: "shape" };
}

function generateMixedSequence(length) {
    const types = ['number', 'word'];
    const words = ["A", "B", "C", "X", "Y", "Z"];
    const sequence = [];
    
    for (let i = 0; i < length; i++) {
        const type = types[Math.floor(Math.random() * types.length)];
        if (type === 'number') {
            sequence.push(Math.floor(Math.random() * 10));
        } else {
            sequence.push(words[Math.floor(Math.random() * words.length)]);
        }
    }
    
    return sequence;
}

function displayMemorySequence(level) {
    const sequenceContainer = document.getElementById('memory-sequence');
    sequenceContainer.innerHTML = '';
    
    document.getElementById('memory-instruction').textContent = 
        `Level ${memoryLevel}: ${level.name}\nPerhatikan dengan seksama!`;
    
    let timeLeft = level.timeLimit;
    const timerElement = document.createElement('div');
    timerElement.className = 'timer';
    timerElement.textContent = `⏰ Waktu: ${timeLeft} detik`;
    sequenceContainer.appendChild(timerElement);
    
    currentTimer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `⏰ Waktu: ${timeLeft} detik`;
        
        if (timeLeft <= 0) {
            clearInterval(currentTimer);
            showMemoryOptions(level);
        }
    }, 1000);
    
    const actualSequence = memorySequence.sequence || memorySequence;
    
    actualSequence.forEach((item, index) => {
        setTimeout(() => {
            const itemElement = document.createElement('div');
            itemElement.className = 'memory-item';
            
            if (level.type === "pattern" && level.patternType === "shapes") {
                itemElement.textContent = item;
                itemElement.style.background = '#ff6b6b';
                itemElement.style.fontSize = '2em';
            } else if (level.type === "pattern" && level.patternType === "math") {
                itemElement.textContent = item;
                itemElement.style.background = '#4e54c8';
            } else {
                itemElement.textContent = item;
                itemElement.style.background = '#51cf66';
            }
            
            sequenceContainer.appendChild(itemElement);
            
            setTimeout(() => {
                if (itemElement.parentNode) {
                    itemElement.parentNode.removeChild(itemElement);
                }
            }, 1000);
        }, index * 1500);
    });
    
    setTimeout(() => {
        if (currentTimer) clearInterval(currentTimer);
        showMemoryOptions(level);
    }, actualSequence.length * 1500 + 500);
}

function showMemoryOptions(level) {
    document.getElementById('memory-instruction').textContent = 
        `Pilih urutan yang benar untuk Level ${memoryLevel}: ${level.name}`;
    
    const optionsContainer = document.getElementById('memory-options');
    optionsContainer.innerHTML = '';
    
    const actualSequence = memorySequence.sequence || memorySequence;
    const options = [actualSequence];
    
    for (let i = 0; i < 3; i++) {
        let wrongSequence;
        
        if (level.type === "recall") {
            wrongSequence = [...actualSequence];
            const randomIndex = Math.floor(Math.random() * wrongSequence.length);
            const availableItems = level.items.filter(item => item !== wrongSequence[randomIndex]);
            wrongSequence[randomIndex] = availableItems[Math.floor(Math.random() * availableItems.length)];
        } 
        else if (level.type === "numbers") {
            wrongSequence = [...actualSequence];
            const randomIndex = Math.floor(Math.random() * wrongSequence.length);
            wrongSequence[randomIndex] = Math.floor(Math.random() * 10);
        }
        else if (level.type === "pattern" && level.patternType === "math") {
            wrongSequence = generateWrongMathPattern(memorySequence);
        }
        else if (level.type === "pattern" && level.patternType === "shapes") {
            wrongSequence = generateWrongShapePattern(memorySequence);
        }
        else {
            wrongSequence = [...actualSequence];
            const randomIndex = Math.floor(Math.random() * wrongSequence.length);
            wrongSequence[randomIndex] = Math.random() > 0.5 ? 
                Math.floor(Math.random() * 10) : 
                ["A", "B", "C", "X", "Y", "Z"][Math.floor(Math.random() * 6)];
        }
        
        options.push(wrongSequence);
    }
    
    shuffleArray(options);
    
    options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        
        const sequenceDisplay = document.createElement('div');
        sequenceDisplay.style.display = 'flex';
        sequenceDisplay.style.justifyContent = 'center';
        sequenceDisplay.style.gap = '8px';
        sequenceDisplay.style.flexWrap = 'wrap';
        
        option.forEach(item => {
            const itemBox = document.createElement('div');
            itemBox.style.cssText = `
                padding: 12px;
                background: var(--secondary);
                color: white;
                border-radius: 6px;
                min-width: 50px;
                text-align: center;
                font-weight: bold;
                font-size: 1.1em;
            `;
            
            itemBox.textContent = item;
            sequenceDisplay.appendChild(itemBox);
        });
        
        optionElement.appendChild(sequenceDisplay);
        optionElement.onclick = function() { checkMemoryAnswer(index, option, level); };
        optionsContainer.appendChild(optionElement);
    });
}

function generateWrongMathPattern(correctSequence) {
    const wrongSequence = [...correctSequence.sequence];
    const randomIndex = Math.floor(Math.random() * wrongSequence.length);
    wrongSequence[randomIndex] = wrongSequence[randomIndex] + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
    return wrongSequence;
}

function generateWrongShapePattern(correctSequence) {
    const shapes = ["▲", "●", "■", "★", "♦"];
    const wrongSequence = [...correctSequence.sequence];
    const randomIndex = Math.floor(Math.random() * wrongSequence.length);
    const currentShape = wrongSequence[randomIndex];
    const availableShapes = shapes.filter(shape => shape !== currentShape);
    wrongSequence[randomIndex] = availableShapes[Math.floor(Math.random() * availableShapes.length)];
    return wrongSequence;
}

function checkMemoryAnswer(optionIndex, selectedSequence, level) {
    if (!memoryGameActive) return;
    
    memoryGameActive = false;
    if (currentTimer) clearInterval(currentTimer);
    
    const actualSequence = memorySequence.sequence || memorySequence;
    const isCorrect = JSON.stringify(selectedSequence) === JSON.stringify(actualSequence);
    
    if (isCorrect) {
        memoryScore += memoryLevel * 15;
        document.getElementById('memory-score').textContent = memoryScore;
        
        if (memoryLevel < Object.keys(memoryLevels).length) {
            document.getElementById('memory-instruction').textContent = 
                `✅ Benar! Naik ke level ${memoryLevel + 1}`;
            document.getElementById('memory-instruction').style.color = '#28a745';
            
            setTimeout(() => {
                memoryLevel++;
                startMemoryGame();
            }, 2000);
        } else {
            document.getElementById('memory-instruction').innerHTML = 
                `🎉 <strong>SELAMAT!</strong> Anda menyelesaikan semua level!<br>Skor akhir: <strong>${memoryScore}</strong>`;
            document.getElementById('memory-instruction').style.color = '#4e54c8';
            
            setTimeout(() => {
                document.getElementById('memory-start').style.display = 'block';
                document.getElementById('memory-start').textContent = 'Main Lagi';
                document.getElementById('memory-start').onclick = function() {
                    memoryScore = 0;
                    memoryLevel = 1;
                    loadMemoryGame();
                };
            }, 3000);
        }
    } else {
        document.getElementById('memory-instruction').innerHTML = 
            `❌ <strong>Salah!</strong> Game berakhir.<br>Skor akhir: <strong>${memoryScore}</strong><br>Level yang dicapai: <strong>${memoryLevel}</strong>`;
        document.getElementById('memory-instruction').style.color = '#ff6b6b';
        
        setTimeout(() => {
            document.getElementById('memory-start').style.display = 'block';
            document.getElementById('memory-start').textContent = 'Coba Lagi';
            document.getElementById('memory-start').onclick = function() {
                memoryScore = 0;
                memoryLevel = 1;
                loadMemoryGame();
            };
        }, 3000);
    }
}

// ========== FUNGSI HASIL ==========
function showPersonalityResult() {
    const personalityType = 
        (personalityScores.E > personalityScores.I ? 'E' : 'I') +
        (personalityScores.S > personalityScores.N ? 'S' : 'N') +
        (personalityScores.T > personalityScores.F ? 'T' : 'F') +
        (personalityScores.J > personalityScores.P ? 'J' : 'P');
    
    document.getElementById('result-title').textContent = "Hasil Tes Kepribadian Anda";
    document.getElementById('result-content').innerHTML = `
        <h3>Tipe Kepribadian: ${personalityType}</h3>
        <div class="result-description">
            <p>${gameData.personality.results[personalityType]}</p>
            <p><strong>Penjelasan Dimensi:</strong></p>
            <ul>
                <li><strong>${personalityType[0]}</strong>: ${personalityType[0] === 'E' ? 'Ekstrovert (Energi dari interaksi sosial)' : 'Introvert (Energi dari waktu sendiri)'}</li>
                <li><strong>${personalityType[1]}</strong>: ${personalityType[1] === 'S' ? 'Sensing (Fokus pada fakta dan detail)' : 'Intuition (Fokus pada pola dan kemungkinan)'}</li>
                <li><strong>${personalityType[2]}</strong>: ${personalityType[2] === 'T' ? 'Thinking (Keputusan berdasarkan logika)' : 'Feeling (Keputusan berdasarkan nilai dan dampak pada orang)'}</li>
                <li><strong>${personalityType[3]}</strong>: ${personalityType[3] === 'J' ? 'Judging (Terstruktur dan terencana)' : 'Perceiving (Fleksibel dan spontan)'}</li>
            </ul>
        </div>
    `;
    
    showSection('result-section');
}

function showStressResult() {
    const maxScore = gameData.stress.questions.length * 2;
    const percentage = (stressScore / maxScore) * 100;
    
    let stressLevel, description, recommendations;
    
    if (percentage >= 80) {
        stressLevel = "Sangat Baik";
        description = "Anda memiliki keterampilan manajemen stres yang sangat baik. Anda tahu cara menghadapi situasi stres dengan efektif.";
        recommendations = "Pertahankan kebiasaan sehat Anda dan pertimbangkan untuk berbagi strategi dengan orang lain.";
    } else if (percentage >= 60) {
        stressLevel = "Baik";
        description = "Anda memiliki keterampilan manajemen stres yang baik, tetapi masih ada ruang untuk perbaikan.";
        recommendations = "Cobalah untuk lebih konsisten dalam menerapkan teknik manajemen stres yang efektif.";
    } else if (percentage >= 40) {
        stressLevel = "Cukup";
        description = "Keterampilan manajemen stres Anda cukup, tetapi Anda mungkin masih kesulitan dalam beberapa situasi stres.";
        recommendations = "Praktikkan teknik manajemen stres secara teratur untuk meningkatkan kemampuan Anda.";
    } else {
        stressLevel = "Perlu Perbaikan";
        description = "Anda mungkin kesulitan mengelola stres secara efektif. Ini adalah area yang perlu Anda kembangkan.";
        recommendations = "Pertimbangkan untuk mempelajari teknik manajemen stres dasar dan mencari dukungan jika diperlukan.";
    }
    
    document.getElementById('result-title').textContent = "Hasil Tes Manajemen Stres Anda";
    document.getElementById('result-content').innerHTML = `
        <h3>Tingkat Keterampilan: ${stressLevel}</h3>
        <div class="result-description">
            <p>${description}</p>
            <p><strong>Rekomendasi:</strong> ${recommendations}</p>
            <p><strong>Teknik Manajemen Stres yang Direkomendasikan:</strong></p>
            <ul>
                ${gameData.stress.techniques.map(tech => `<li>${tech}</li>`).join('')}
            </ul>
        </div>
    `;
    
    showSection('result-section');
}

function showEmotionResult() {
    const percentage = (emotionScore / gameData.emotion.questions.length) * 100;
    
    let skillLevel, description;
    
    if (percentage >= 80) {
        skillLevel = "Sangat Baik";
        description = "Anda memiliki kemampuan pengenalan emosi yang sangat baik. Anda peka terhadap ekspresi emosi orang lain.";
    } else if (percentage >= 60) {
        skillLevel = "Baik";
        description = "Anda memiliki kemampuan pengenalan emosi yang baik, meskipun mungkin ada beberapa emosi yang masih membingungkan.";
    } else if (percentage >= 40) {
        skillLevel = "Cukup";
        description = "Kemampuan pengenalan emosi Anda cukup, tetapi ada ruang untuk perbaikan dalam membedakan beberapa emosi.";
    } else {
        skillLevel = "Perlu Perbaikan";
        description = "Anda mungkin kesulitan mengenali emosi dengan akurat. Ini adalah keterampilan yang dapat dikembangkan dengan latihan.";
    }
    
    document.getElementById('result-title').textContent = "Hasil Tes Pengenalan Emosi Anda";
    document.getElementById('result-content').innerHTML = `
        <h3>Tingkat Keterampilan: ${skillLevel}</h3>
        <div class="result-description">
            <p>${description}</p>
            <p>Skor Anda: ${emotionScore} dari ${gameData.emotion.questions.length} (${percentage.toFixed(1)}%)</p>
            <p><strong>Tips untuk Meningkatkan Pengenalan Emosi:</strong></p>
            <ul>
                <li>Perhatikan ekspresi wajah, bahasa tubuh, dan nada suara orang lain</li>
                <li>Latih empati dengan mencoba memahami perasaan orang lain dari perspektif mereka</li>
                <li>Perhatikan konteks situasi untuk membantu mengidentifikasi emosi yang tepat</li>
                <li>Berkomunikasi secara terbuka tentang perasaan untuk memvalidasi pemahaman Anda</li>
            </ul>
        </div>
    `;
    
    showSection('result-section');
}

function showPerceptionResult() {
    const percentage = (perceptionScore / gameData.perception.questions.length) * 100;
    
    let skillLevel, description;
    
    if (percentage >= 80) {
        skillLevel = "Sangat Baik";
        description = "Anda memiliki kemampuan persepsi visual yang sangat tajam. Anda jarang tertipu oleh ilusi optik.";
    } else if (percentage >= 60) {
        skillLevel = "Baik";
        description = "Kemampuan persepsi visual Anda baik, meskipun terkadang masih bisa tertipu oleh beberapa ilusi.";
    } else if (percentage >= 40) {
        skillLevel = "Cukup";
        description = "Kemampuan persepsi visual Anda cukup, tetapi perlu lebih berhati-hati dengan ilusi optik.";
    } else {
        skillLevel = "Perlu Latihan";
        description = "Anda mudah tertipu oleh ilusi optik. Ini normal! Kemampuan ini bisa dilatih dengan pengalaman.";
    }
    
    document.getElementById('result-title').textContent = "Hasil Tes Persepsi Visual Anda";
    document.getElementById('result-content').innerHTML = `
        <h3>Tingkat Keterampilan: ${skillLevel}</h3>
        <div class="result-description">
            <p>${description}</p>
            <p>Skor Anda: ${perceptionScore} dari ${gameData.perception.questions.length} (${percentage.toFixed(1)}%)</p>
            <p><strong>Fakta Menarik tentang Persepsi Visual:</strong></p>
            <ul>
                <li>Otak kita sering mengisi informasi yang hilang berdasarkan pengalaman masa lalu</li>
                <li>Ilusi optik terjadi karena otak mencoba menginterpretasi informasi visual dengan cepat</li>
                <li>Setiap orang memiliki kepekaan visual yang berbeda-beda</li>
                <li>Latihan dapat meningkatkan ketajaman persepsi visual Anda</li>
            </ul>
        </div>
    `;
    
    showSection('result-section');
}

// ========== FUNGSI UTILITAS ==========
function resetGameState() {
    currentGame = "";
    currentQuestion = 0;
    personalityScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    stressScore = 0;
    emotionScore = 0;
    perceptionScore = 0;
    memoryScore = 0;
    memoryLevel = 1;
    memorySequence = [];
    userSequence = [];
    memoryGameActive = false;
    if (currentTimer) {
        clearInterval(currentTimer);
        currentTimer = null;
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    showSection('main-menu');
});