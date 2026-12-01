// CONFIGURAÇÃO DE CORES CUSTOMIZADAS DO TAILWIND
tailwind.config = {
    theme: {
        extend: {
            colors: {
                senai: {
                    blue: '#0054A6',
                    dark: '#002D62',
                    light: '#EBF3FA',
                    accent: '#FF6B00'
                }
            }
        }
    }
};

// ESTADO GLOBAL DA APLICAÇÃO
let globalZoomLevel = 100; // Zoom em Porcentagem
let isLibrasActive = true;
let isScreenReaderActive = false;
let isTeacherLoggedIn = false;
let quizScore = 0;
let currentQuizIndex = 0;

// SÍNTESE DE VOZ DA WEB SPEECH API
const synth = window.speechSynthesis;

// 1. APRIMORAMENTO DE ZOOM GLOBAL (AMPLIA TODOS OS ELEMENTOS)
function changeGlobalZoom(delta) {
    globalZoomLevel += delta;
    if (globalZoomLevel < 70) globalZoomLevel = 70;
    if (globalZoomLevel > 160) globalZoomLevel = 160;

    applyGlobalZoom();
}

function resetGlobalZoom() {
    globalZoomLevel = 100;
    applyGlobalZoom();
}

function applyGlobalZoom() {
    const zoomRatio = globalZoomLevel / 100;
    document.documentElement.style.setProperty('--global-zoom', zoomRatio);
    document.getElementById('app-body').style.zoom = zoomRatio;
}

// 2. LEITOR DE TELA (SINTETIZADOR DE VOZ JS)
function toggleScreenReader() {
    isScreenReaderActive = !isScreenReaderActive;
    const statusEl = document.getElementById('reader-status');
    const btnEl = document.getElementById('btn-reader-toggle');

    if (isScreenReaderActive) {
        statusEl.innerText = 'ON';
        statusEl.className = 'ml-1 uppercase text-[10px] font-black text-green-400';
        btnEl.classList.add('bg-white/40');
        speakText("Leitor de tela ativado. Passe o mouse ou clique sobre o conteúdo para ouvir.");
        attachScreenReaderEvents();
    } else {
        statusEl.innerText = 'OFF';
        statusEl.className = 'ml-1 uppercase text-[10px] font-black text-yellow-300';
        btnEl.classList.remove('bg-white/40');
        synth.cancel();
        speakText("Leitor de tela desativado.");
        detachScreenReaderEvents();
    }
}

function speakText(text) {
    if (!synth) return;
    synth.cancel(); // Cancela falas anteriores
    if (!text || text.trim() === '') return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.0;
    synth.speak(utterance);
}

function attachScreenReaderEvents() {
    const readableElements = document.querySelectorAll('h1, h2, h3, h4, h5, p, button, a, td, th, label, span');
    readableElements.forEach(el => {
        el.addEventListener('mouseenter', handleReaderHover);
        el.addEventListener('click', handleReaderClick);
    });
}

function detachScreenReaderEvents() {
    const readableElements = document.querySelectorAll('h1, h2, h3, h4, h5, p, button, a, td, th, label, span');
    readableElements.forEach(el => {
        el.removeEventListener('mouseenter', handleReaderHover);
        el.removeEventListener('click', handleReaderClick);
        el.classList.remove('screen-reader-highlight');
    });
}

function handleReaderHover(e) {
    if (!isScreenReaderActive) return;
    const el = e.currentTarget;
    document.querySelectorAll('.screen-reader-highlight').forEach(item => item.classList.remove('screen-reader-highlight'));
    el.classList.add('screen-reader-highlight');
    speakText(el.innerText);
}

function handleReaderClick(e) {
    if (!isScreenReaderActive) return;
    const el = e.currentTarget;
    speakText(el.innerText);
}

function readCurrentPageContent() {
    const activeSection = document.querySelector('.tab-content:not(.hidden)');
    if (activeSection) {
        speakText("Lendo conteúdo visível da página. " + activeSection.innerText);
    }
}

// 3. AUTENTICAÇÃO E LOGIN DA ÁREA DO PROFESSOR
function handleTeacherLogin(e) {
    e.preventDefault();
    const email = document.getElementById('teacher-email').value.trim();
    const password = document.getElementById('teacher-password').value.trim();
    const errorEl = document.getElementById('login-error');

    // Credenciais Demonstrativas
    if (email === "prof.gabriel@senai.br" && password === "123") {
        isTeacherLoggedIn = true;
        errorEl.classList.add('hidden');
        document.getElementById('teacher-login-card').classList.add('hidden');
        document.getElementById('teacher-dashboard').classList.remove('hidden');
        speakText("Login realizado com sucesso. Bem-vindo, Professor Gabriel Rodrigues.");
    } else {
        errorEl.classList.remove('hidden');
        speakText("Falha na autenticação. Verifique o e-mail e a senha informados.");
    }
}

function logoutTeacher() {
    isTeacherLoggedIn = false;
    document.getElementById('teacher-dashboard').classList.add('hidden');
    document.getElementById('teacher-login-card').classList.remove('hidden');
    document.getElementById('teacher-email').value = '';
    document.getElementById('teacher-password').value = '';
    speakText("Sessão encerrada com sucesso.");
}

function filterStudentsByClass(classVal) {
    const tbody = document.getElementById('student-table-body');
    if (classVal === '2tds') {
        tbody.innerHTML = `
            <tr class="hover:bg-gray-50">
                <td class="p-3 font-bold text-gray-800">Lucas Mendes</td>
                <td class="p-3">Desenvolvimento de Sistemas</td>
                <td class="p-3"><div class="w-32 bg-gray-200 rounded-full h-2"><div class="bg-green-500 h-2 rounded-full" style="width: 90%"></div></div></td>
                <td class="p-3"><span class="bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-semibold">Padrão</span></td>
                <td class="p-3"><button class="text-senai-blue font-bold hover:underline">Ver Relatório</button></td>
            </tr>
            <tr class="hover:bg-gray-50">
                <td class="p-3 font-bold text-gray-800">Mariana Oliveira</td>
                <td class="p-3">Banco de Dados</td>
                <td class="p-3"><div class="w-32 bg-gray-200 rounded-full h-2"><div class="bg-blue-500 h-2 rounded-full" style="width: 75%"></div></div></td>
                <td class="p-3"><span class="bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-semibold">Libras Ativo</span></td>
                <td class="p-3"><button class="text-senai-blue font-bold hover:underline">Ver Relatório</button></td>
            </tr>
        `;
    } else {
        tbody.innerHTML = `
            <tr class="hover:bg-gray-50">
                <td class="p-3 font-bold text-gray-800">Ana Beatriz Silva</td>
                <td class="p-3">Desenvolvimento de Sistemas</td>
                <td class="p-3"><div class="w-32 bg-gray-200 rounded-full h-2"><div class="bg-green-500 h-2 rounded-full" style="width: 85%"></div></div></td>
                <td class="p-3"><span class="bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-semibold">Libras Ativo</span></td>
                <td class="p-3"><button class="text-senai-blue font-bold hover:underline">Ver Relatório</button></td>
            </tr>
            <tr class="hover:bg-gray-50">
                <td class="p-3 font-bold text-gray-800">Carlos Eduardo Souza</td>
                <td class="p-3">Lógica & Algoritmos</td>
                <td class="p-3"><div class="w-32 bg-gray-200 rounded-full h-2"><div class="bg-senai-blue h-2 rounded-full" style="width: 60%"></div></div></td>
                <td class="p-3"><span class="bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-semibold">Leitor de Tela</span></td>
                <td class="p-3"><button class="text-senai-blue font-bold hover:underline">Ver Relatório</button></td>
            </tr>
            <tr class="hover:bg-gray-50">
                <td class="p-3 font-bold text-gray-800">Gabriel Rodrigues</td>
                <td class="p-3">Informática Básica</td>
                <td class="p-3"><div class="w-32 bg-gray-200 rounded-full h-2"><div class="bg-yellow-500 h-2 rounded-full" style="width: 40%"></div></div></td>
                <td class="p-3"><span class="bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-semibold">Padrão</span></td>
                <td class="p-3"><button class="text-senai-blue font-bold hover:underline">Ver Relatório</button></td>
            </tr>
        `;
    }
}

// NAVEGAÇÃO ENTRE ABAS
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(`tab-${tabId}`).classList.remove('hidden');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('text-senai-blue', 'text-senai-accent');
        btn.classList.add('text-gray-600');
    });
    
    const activeBtn = document.getElementById(`nav-${tabId}`);
    if (activeBtn) {
        activeBtn.classList.remove('text-gray-600');
        activeBtn.classList.add('text-senai-blue');
    }

    if (tabId === 'games') {
        initQuiz();
    }

    if (isScreenReaderActive) {
        setTimeout(attachScreenReaderEvents, 100);
    }
}

// SALA DE AULA
function openLesson(type) {
    switchTab('modules');
    const titleEl = document.getElementById('lesson-title');
    if (type === 'basico') titleEl.innerText = "Aula 1.1: O que é Hardware e Software?";
    if (type === 'logica') titleEl.innerText = "Aula 2.1: Introdução a Algoritmos e Fluxogramas";
    if (type === 'dev') titleEl.innerText = "Aula 3.1: Construindo sua Primeira Página com HTML";
}

// ALTO CONTRASTE
function toggleHighContrast() {
    document.getElementById('app-body').classList.toggle('high-contrast');
}

// LIBRAS
function toggleLibrasGlobal() {
    isLibrasActive = !isLibrasActive;
    const statusEl = document.getElementById('libras-status');
    const overlay = document.getElementById('libras-overlay');
    
    statusEl.innerText = isLibrasActive ? 'ON' : 'OFF';
    if (isLibrasActive) {
        overlay.classList.remove('hidden');
    } else {
        overlay.classList.add('hidden');
    }
}

function toggleLibrasOverlay() {
    const overlay = document.getElementById('libras-overlay');
    overlay.classList.toggle('hidden');
}

// DESAFIO RÁPIDO DA AULA
function checkAnswer(btn, isCorrect) {
    const feedback = document.getElementById('exercise-feedback');
    feedback.classList.remove('hidden', 'text-green-600', 'text-red-600');
    
    if (isCorrect) {
        feedback.innerText = "Correto! Memória RAM e Teclado são Hardwares físicos (+50 XP).";
        feedback.classList.add('text-green-600');
        btn.classList.add('bg-green-100', 'border-green-500');
        speakText("Correto! Memória RAM e Teclado são Hardwares físicos.");
    } else {
        feedback.innerText = "Incorreto. Tente novamente! Lembre-se: Hardware é a parte física.";
        feedback.classList.add('text-red-600');
        btn.classList.add('bg-red-100', 'border-red-500');
        speakText("Incorreto. Tente novamente! Lembre-se: Hardware é a parte física.");
    }
}

// QUIZ GAMIFICADO
const quizData = [
    {
        q: "1. Qual é a principal função da Memória RAM em um computador?",
        options: [
            "Armazenar arquivos permanentemente",
            "Armazenar dados temporários para acesso rápido pelo processador",
            "Exibir imagens no monitor",
            "Fornecer energia para os componentes"
        ],
        correct: 1
    },
    {
        q: "2. Na lógica de programação, para que serve a estrutura 'SE / SENÃO' (IF / ELSE)?",
        options: [
            "Para repetir um trecho de código infinitamente",
            "Para criar um banco de dados",
            "Para tomar decisões com base em uma condição",
            "Para desligar o computador"
        ],
        correct: 2
    },
    {
        q: "3. O que significa a sigla HTML no desenvolvimento web?",
        options: [
            "HyperText Markup Language",
            "High Technology Modern Language",
            "Home Tool Management Line",
            "Hardware Technical Mode Logic"
        ],
        correct: 0
    }
];

function initQuiz() {
    quizScore = 0;
    currentQuizIndex = 0;
    document.getElementById('quiz-score').innerText = `${quizScore} Pontos`;
    document.getElementById('quiz-screen').classList.remove('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
    loadQuizQuestion();
}

function loadQuizQuestion() {
    const data = quizData[currentQuizIndex];
    document.getElementById('quiz-step').innerText = `Pergunta ${currentQuizIndex + 1} de ${quizData.length}`;
    document.getElementById('quiz-question').innerText = data.q;
    
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';

    data.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = "w-full text-left bg-gray-800 hover:bg-senai-blue text-white p-4 rounded-xl text-xs md:text-sm border border-gray-700 transition flex items-center justify-between";
        btn.innerHTML = `<span>${opt}</span> <i class="fa-solid fa-chevron-right text-xs opacity-50"></i>`;
        btn.onclick = () => handleQuizAnswer(idx);
        optionsContainer.appendChild(btn);
    });
}

function handleQuizAnswer(selectedIdx) {
    const data = quizData[currentQuizIndex];
    if (selectedIdx === data.correct) {
        quizScore += 100;
        document.getElementById('quiz-score').innerText = `${quizScore} Pontos`;
    }

    currentQuizIndex++;
    if (currentQuizIndex < quizData.length) {
        loadQuizQuestion();
    } else {
        document.getElementById('quiz-screen').classList.add('hidden');
        document.getElementById('quiz-result').classList.remove('hidden');
    }
}

function restartQuiz() {
    initQuiz();
}

// CHATBOT / GUIA VIRTUAL
function toggleChat() {
    document.getElementById('chat-box').classList.toggle('hidden');
}

function openChat() {
    document.getElementById('chat-box').classList.remove('hidden');
}

function handleChatSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (msg) {
        sendQuickMsg(msg);
        input.value = '';
    }
}

function sendQuickMsg(text) {
    const container = document.getElementById('chat-messages');
    
    const userDiv = document.createElement('div');
    userDiv.className = "bg-senai-blue text-white p-3 rounded-xl shadow-sm max-w-[85%] ml-auto text-right";
    userDiv.innerText = text;
    container.appendChild(userDiv);

    setTimeout(() => {
        const botDiv = document.createElement('div');
        botDiv.className = "bg-white p-3 rounded-xl shadow-sm border border-gray-100 max-w-[85%]";
        
        let reply = "Essa é uma excelente dúvida! Posso te ajudar a explorar esse conteúdo nos nossos módulos de estudo ou através das aulas com Libras.";
        
        const lower = text.toLowerCase();
        if (lower.includes('algoritmo')) {
            reply = "Um <strong>Algoritmo</strong> é como uma receita de bolo: uma sequência lógica de passos para resolver um problema!";
        } else if (lower.includes('html')) {
            reply = "<strong>HTML</strong> é a linguagem de marcação usada para estruturar o conteúdo de todas as páginas da Web!";
        } else if (lower.includes('libras')) {
            reply = "Para ativar o intérprete de Libras, basta clicar no botão <strong>Intérprete Libras</strong> na barra superior!";
        }

        botDiv.innerHTML = reply;
        container.appendChild(botDiv);
        container.scrollTop = container.scrollHeight;
        if (isScreenReaderActive) speakText(reply.replace(/<[^>]*>?/gm, ''));
    }, 600);

    container.scrollTop = container.scrollHeight;
}