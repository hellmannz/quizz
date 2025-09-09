let currentQuestion = 0;
let scoreA = 0;
let scoreB = 0;
let activeTeam = null;
const TOTAL_QUESTIONS = 10;

// Sons
let introAudio = new Audio("som/perguntashowdomilhao.mp3");
let correctAudio = new Audio("som/certa a resposta.mp3");
let wrongAudio = new Audio("som/silvio-santos-resposta-errada.mp3");

// Carregar sons (se não existirem, usar sons padrão do navegador)
function loadAudio(audio, src) {
  audio.src = src;
  audio.load();
}

function initQuiz() {
  // Pegar apenas 10 perguntas aleatórias
  shuffledQuestions = shuffle([...questions]).slice(0, TOTAL_QUESTIONS);
  currentQuestion = 0;
  scoreA = 0;
  scoreB = 0;
  activeTeam = null;
  document.getElementById("scoreA").textContent = "0";
  document.getElementById("scoreB").textContent = "0";
  document.getElementById("result").classList.add("is-hidden");
  document.getElementById("question").textContent = `Escolha um time para começar! (0/${TOTAL_QUESTIONS})`;
  document.getElementById("options").innerHTML = "";
  hideNotification();
  
  // Reativar botões dos times
  const teamButtons = document.querySelectorAll('.team-button');
  teamButtons.forEach(btn => btn.disabled = false);
}

function chooseTeam(team) {
  if (activeTeam === null) {
    activeTeam = team;
    const teamButtons = document.querySelectorAll('.team-button');
    teamButtons.forEach(btn => btn.disabled = true);
    
    showNotification(`⏰ Time ${team} vai responder!`, 'is-info');
    
    playIntroSound().then(() => {
      loadQuestion();
    }).catch(() => {
      loadQuestion();
    });
  }
}

function playIntroSound() {
  return new Promise((resolve, reject) => {
    introAudio.currentTime = 0;
    introAudio.play().then(() => {
      introAudio.onended = () => resolve();
    }).catch(err => {
      console.warn("⚠️ Som bloqueado:", err);
      reject(err);
    });
  });
}

function playSound(audio) {
  audio.currentTime = 0;
  audio.play().catch(err => {
    console.warn("⚠️ Som bloqueado:", err);
  });
}

function loadQuestion() {
  hideNotification();
  
  if (currentQuestion >= shuffledQuestions.length) {
    endQuiz();
    return;
  }

  const q = shuffledQuestions[currentQuestion];
  document.getElementById("question").textContent = `Pergunta ${currentQuestion + 1}/${TOTAL_QUESTIONS}: ${q.question}`;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((option, index) => {
    const col = document.createElement("div");
    col.className = "column is-half";

    const btn = document.createElement("button");
    // Botões maiores com texto maior
    btn.className = "button is-light is-fullwidth option-button is-large";
    btn.style.fontSize = "1.3rem";
    btn.style.minHeight = "80px";
    btn.style.margin = "8px 0";
    btn.textContent = option;
    btn.onclick = () => checkAnswer(index, btn);

    col.appendChild(btn);
    optionsDiv.appendChild(col);
  });
}

function checkAnswer(choice, button) {
  const q = shuffledQuestions[currentQuestion];
  const buttons = document.querySelectorAll("#options button");

  // Bloquear cliques adicionais
  buttons.forEach(b => b.disabled = true);

  if (choice === q.answer) {
    button.classList.remove("is-light");
    button.classList.add("is-success");
    playSound(correctAudio); // Som de acerto
    
    if (activeTeam === "A") {
      scoreA++;
      document.getElementById("scoreA").textContent = scoreA;
      showNotification('✅ Acertou! Ponto para o Time A', 'is-success');
    } else {
      scoreB++;
      document.getElementById("scoreB").textContent = scoreB;
      showNotification('✅ Acertou! Ponto para o Time B', 'is-success');
    }
  } else {
    button.classList.remove("is-light");
    button.classList.add("is-danger");
    playSound(wrongAudio); // Som de erro

    // Marcar a resposta correta
    buttons[q.answer].classList.remove("is-light");
    buttons[q.answer].classList.add("is-success");

    // Ponto vai pro outro time
    if (activeTeam === "A") {
      scoreB++;
      document.getElementById("scoreB").textContent = scoreB;
      showNotification('❌ Time A errou! Ponto para o Time B', 'is-danger');
    } else {
      scoreA++;
      document.getElementById("scoreA").textContent = scoreA;
      showNotification('❌ Time B errou! Ponto para o Time A', 'is-danger');
    }
  }

  // Avançar para próxima pergunta depois de 2s
  setTimeout(() => {
    currentQuestion++;
    activeTeam = null;
    hideNotification();
    
    // Reativar botões dos times para próxima pergunta
    const teamButtons = document.querySelectorAll('.team-button');
    teamButtons.forEach(btn => btn.disabled = false);
    
    if (currentQuestion < shuffledQuestions.length) {
      document.getElementById("question").textContent = `Escolha o próximo time! (${currentQuestion}/${TOTAL_QUESTIONS})`;
      document.getElementById("options").innerHTML = "";
    } else {
      endQuiz();
    }
  }, 2000);
}

function endQuiz() {
  document.getElementById("question").textContent = "Fim do Quiz!";
  document.getElementById("options").innerHTML = "";
  hideNotification();

  const finalScore = document.getElementById("finalScore");
  if (scoreA > scoreB) {
    finalScore.textContent = `🏆 Time A venceu com ${scoreA} pontos contra ${scoreB}!`;
  } else if (scoreB > scoreA) {
    finalScore.textContent = `🏆 Time B venceu com ${scoreB} pontos contra ${scoreA}!`;
  } else {
    finalScore.textContent = `🤝 Empate! Ambos os times fizeram ${scoreA} pontos.`;
  }

  document.getElementById("result").classList.remove("is-hidden");
}

function restartQuiz() {
  initQuiz();
}

// Funções para notificações
function showNotification(message, type) {
  const notification = document.getElementById('notification-message');
  notification.textContent = message;
  notification.className = `notification ${type} has-text-centered`;
  notification.classList.remove('is-hidden');
}

function hideNotification() {
  const notification = document.getElementById('notification-message');
  notification.classList.add('is-hidden');
}

// Inicializar o quiz quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
  initQuiz();
});