// ===== Quiz Data =====
const questions = [
    {
        question: "Comment démarres-tu ta journée ?",
        answers: [
            { text: "Pleine d'énergie, prête à conquérir le monde !", fruit: "orange" },
            { text: "Doucement, avec un bon petit-déj tranquille", fruit: "peche" },
            { text: "Avec style et une tenue parfaite", fruit: "cerise" },
            { text: "En mode créatif, pleine d'idées", fruit: "fraise" }
        ]
    },
    {
        question: "Ton week-end idéal ressemble à quoi ?",
        answers: [
            { text: "Une aventure en plein air", fruit: "orange" },
            { text: "Cocooning à la maison avec un bon film", fruit: "peche" },
            { text: "Shopping et brunch avec les copines", fruit: "cerise" },
            { text: "Un atelier créatif ou une expo", fruit: "fraise" }
        ]
    },
    {
        question: "Quelle est ta couleur préférée ?",
        answers: [
            { text: "Orange ou jaune soleil", fruit: "orange" },
            { text: "Rose ou pêche tout doux", fruit: "peche" },
            { text: "Rouge passion", fruit: "cerise" },
            { text: "Rose vif ou rouge fraise", fruit: "fraise" }
        ]
    },
    {
        question: "Comment tes amies te décrivent ?",
        answers: [
            { text: "Toujours de bonne humeur et motivante", fruit: "orange" },
            { text: "Douce, attentionnée et à l'écoute", fruit: "peche" },
            { text: "Glamour et un peu mystérieuse", fruit: "cerise" },
            { text: "Créative et pleine de surprises", fruit: "fraise" }
        ]
    },
    {
        question: "Ta devise dans la vie ?",
        answers: [
            { text: "Carpe diem ! Vis chaque jour à fond", fruit: "orange" },
            { text: "La douceur de vivre avant tout", fruit: "peche" },
            { text: "Be bold, be beautiful", fruit: "cerise" },
            { text: "La vie est une fête", fruit: "fraise" }
        ]
    }
];

const results = {
    orange: {
        name: "Orange",
        emoji: "🍊",
        description: "Tu es comme une orange : rayonnante, pleine de vitamines et d'énergie positive ! Tu illumines la vie de ceux qui t'entourent avec ton optimisme contagieux.",
        trait: "✨ Ton super-pouvoir : Répandre la bonne humeur partout où tu passes !"
    },
    peche: {
        name: "Pêche",
        emoji: "🍑",
        description: "Douce et veloutée comme une pêche, tu as ce petit côté cozy qui fait qu'on se sent bien près de toi. Tu es l'amie parfaite pour les moments de réconfort.",
        trait: "💕 Ton super-pouvoir : Créer une atmosphère de douceur et de bien-être !"
    },
    cerise: {
        name: "Cerise",
        emoji: "🍒",
        description: "Glamour et pétillante comme une cerise ! Tu as ce petit quelque chose d'irrésistible qui attire tous les regards. Sophistiquée mais jamais ennuyeuse.",
        trait: "💋 Ton super-pouvoir : Être fabuleuse en toutes circonstances !"
    },
    fraise: {
        name: "Fraise",
        emoji: "🍓",
        description: "Comme une fraise, tu es fraîche, fun et adorable ! Tu apportes de la joie et de la créativité partout où tu vas. Impossible de résister à ton charme.",
        trait: "🎨 Ton super-pouvoir : Transformer le quotidien en moment magique !"
    }
};

// ===== Quiz Logic =====
let currentQuestion = 0;
let scores = { orange: 0, peche: 0, cerise: 0, fraise: 0 };

const quizStart = document.getElementById('quiz-start');
const quizQuestions = document.getElementById('quiz-questions');
const quizResult = document.getElementById('quiz-result');
const startBtn = document.getElementById('start-quiz');
const restartBtn = document.getElementById('restart-quiz');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const progressBar = document.getElementById('progress');
const questionCounter = document.getElementById('question-counter');

function startQuiz() {
    currentQuestion = 0;
    scores = { orange: 0, peche: 0, cerise: 0, fraise: 0 };
    quizStart.classList.add('hidden');
    quizResult.classList.add('hidden');
    quizQuestions.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    questionText.textContent = question.question;
    questionCounter.textContent = `Question ${currentQuestion + 1}/${questions.length}`;
    progressBar.style.width = `${((currentQuestion) / questions.length) * 100}%`;

    answersContainer.innerHTML = '';
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.classList.add('answer-btn');
        btn.textContent = answer.text;
        btn.addEventListener('click', () => selectAnswer(answer.fruit));
        btn.style.animationDelay = `${index * 0.1}s`;
        answersContainer.appendChild(btn);
    });
}

function selectAnswer(fruit) {
    scores[fruit]++;
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizQuestions.classList.add('hidden');
    quizResult.classList.remove('hidden');
    progressBar.style.width = '100%';

    // Find the fruit with highest score
    const winningFruit = Object.keys(scores).reduce((a, b) =>
        scores[a] > scores[b] ? a : b
    );

    const result = results[winningFruit];
    document.getElementById('result-fruit').textContent = result.emoji;
    document.getElementById('result-name').textContent = result.name;
    document.getElementById('result-description').textContent = result.description;
    document.getElementById('result-trait').textContent = result.trait;
}

function restartQuiz() {
    quizResult.classList.add('hidden');
    quizStart.classList.remove('hidden');
}

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);

// ===== Scroll Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Navbar Background on Scroll =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 228, 230, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 228, 230, 0.95)';
    }
});
