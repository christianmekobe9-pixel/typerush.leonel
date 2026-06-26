

window.addEventListener('DOMContentLoaded', () => {
    const progressFill = document.querySelector('.progress-fill');
    const splashScreen = document.getElementById('splash-screen');
    const uiScreen = document.getElementById('ui-screen');

    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            
            setTimeout(() => {
                splashScreen.classList.add('hidden');
                uiScreen.classList.remove('hidden');
                initHighscore();
            }, 400);
        }
        if (progressFill) progressFill.style.width = `${progress}%`;
    }, 150);
});


const gameContainer = document.getElementById('game-container');
const player = document.getElementById('player');
const scoreVal = document.getElementById('score-val');
const comboVal = document.getElementById('combo-val');
const livesIconsContainer = document.getElementById('lives-icons-container');
const uiScreen = document.getElementById('ui-screen');
const uiTitle = document.getElementById('ui-title');
const statsContainer = document.getElementById('stats-container');
const uiScoreFinal = document.getElementById('ui-score-final');
const uiBestScore = document.querySelector('#ui-best-score span');


const startBtn = document.getElementById('start-btn');
const howToPlayBtn = document.getElementById('how-to-play-btn');
const closeTutoBtn = document.getElementById('close-tuto-btn');
const tutorialModal = document.getElementById('tutorial-modal');
const settingsToggleBtn = document.getElementById('settings-toggle-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings-btn');


const settingAudio = document.getElementById('setting-audio');
const settingVibrate = document.getElementById('setting-vibrate');
const settingDifficulty = document.getElementById('setting-difficulty');


let gameState = {
    score: 0,
    highscore: 0,
    combo: 1,
    lives: 3,
    isGameOver: true,
    playerX: 0,
    objects: [],
    speedMultiplier: 1,
    difficultySettings: {
        easy: { spawnRate: 1500, speedBase: 2, speedStep: 0.03 },
        normal: { spawnRate: 1100, speedBase: 3, speedStep: 0.05 },
        hard: { spawnRate: 800, speedBase: 4.5, speedStep: 0.08 }
    }
};

const PLAYER_WIDTH = 80;
let spawnTimerInterval = null;


function initHighscore() {
    const savedHighscore = localStorage.getItem('neon_catch_highscore');
    if (savedHighscore) {
        gameState.highscore = parseInt(savedHighscore, 10);
    } else {
        gameState.highscore = 0;
    }
    uiBestScore.textContent = gameState.highscore;
}

function updateHighscore() {
    if (gameState.score > gameState.highscore) {
        gameState.highscore = gameState.score;
        localStorage.setItem('neon_catch_highscore', gameState.highscore);
        uiBestScore.textContent = gameState.highscore;
    }
}


function handleTouch(e) {
    if (gameState.isGameOver) return;
    
    const touchX = e.touches[0].clientX;
    const containerRect = gameContainer.getBoundingClientRect();
    let relativeX = touchX - containerRect.left;

    
    if (relativeX < PLAYER_WIDTH / 2) relativeX = PLAYER_WIDTH / 2;
    if (relativeX > containerRect.width - PLAYER_WIDTH / 2) relativeX = containerRect.width - PLAYER_WIDTH / 2;

    gameState.playerX = relativeX;
    player.style.left = `${gameState.playerX}px`;
}

gameContainer.addEventListener('touchstart', handleTouch, { passive: true });
gameContainer.addEventListener('touchmove', handleTouch, { passive: true });


howToPlayBtn.addEventListener('click', () => tutorialModal.classList.remove('hidden'));
closeTutoBtn.addEventListener('click', () => tutorialModal.classList.add('hidden'));

settingsToggleBtn.addEventListener('click', () => settingsModal.classList.remove('hidden'));
closeSettingsBtn.addEventListener('click', () => settingsModal.classList.add('hidden'));


function triggerVibration(duration) {
    if (settingVibrate.checked && navigator.vibrate) {
        navigator.vibrate(duration);
    }
}


function renderLives() {
    livesIconsContainer.innerHTML = '';
    for (let i = 0; i < 3; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart-icon';
        heart.textContent = '❤️';
        
        if (i >= gameState.lives) {
            heart.style.opacity = '0.2';
            heart.style.filter = 'grayscale(100%)';
        }
        livesIconsContainer.appendChild(heart);
    }
}


startBtn.addEventListener('click', startGame);

function startGame() {
    
    gameState.score = 0;
    gameState.combo = 1;
    gameState.lives = 3;
    gameState.isGameOver = false;
    gameState.speedMultiplier = 1;

    
    gameState.objects.forEach(obj => obj.element.remove());
    gameState.objects = [];

    
    scoreVal.textContent = '0000';
    comboVal.textContent = 'x1';
    renderLives();

    
    uiScreen.classList.add('hidden');

    
    gameState.playerX = gameContainer.clientWidth / 2;
    player.style.left = `${gameState.playerX}px`;

    
    const diffSelected = settingDifficulty.value;
    const config = gameState.difficultySettings[diffSelected];

    
    if (spawnTimerInterval) clearInterval(spawnTimerInterval);
    spawnTimerInterval = setInterval(() => {
        if (!gameState.isGameOver) spawnObject(config.speedBase);
    }, config.spawnRate);

   
    requestAnimationFrame(updateGame);
}


function spawnObject(speedBase) {
    const objEl = document.createElement('div');
    objEl.classList.add('falling-object');
    
    const containerWidth = gameContainer.clientWidth;
    
    const randomX = Math.random() * (containerWidth - 24); 
    
    objEl.style.left = `${randomX}px`;
    objEl.style.top = `-24px`;
    gameContainer.appendChild(objEl);

    gameState.objects.push({
        element: objEl,
        x: randomX,
        y: -24,
        speed: (Math.random() * 1.5 + speedBase) * gameState.speedMultiplier
    });
}


function updateGame() {
    if (gameState.isGameOver) return;

    const containerHeight = gameContainer.clientHeight;
    const playerRect = player.getBoundingClientRect();
    const diffSelected = settingDifficulty.value;
    const currentStep = gameState.difficultySettings[diffSelected].speedStep;

    for (let i = gameState.objects.length - 1; i >= 0; i--) {
        let obj = gameState.objects[i];
        
       
        obj.y += obj.speed;
        obj.element.style.top = `${obj.y}px`;

        const objRect = obj.element.getBoundingClientRect();

        
        if (
            objRect.bottom >= playerRect.top &&
            objRect.top <= playerRect.bottom &&
            objRect.right >= playerRect.left &&
            objRect.left <= playerRect.right
        ) {
            
            gameState.score += 10 * gameState.combo;
            
            scoreVal.textContent = String(gameState.score).padStart(4, '0');

            
            triggerVibration(15);

         
            if (gameState.combo < 5) {
                gameState.combo++;
                comboVal.textContent = `x${gameState.combo}`;
            }

            
            gameState.speedMultiplier += currentStep;

            
            obj.element.remove();
            gameState.objects.splice(i, 1);
            continue;
        }

        
        if (obj.y > containerHeight) {
            gameState.lives--;
            gameState.combo = 1; 
            comboVal.textContent = 'x1';
            renderLives();

            triggerVibration(120);

            obj.element.remove();
            gameState.objects.splice(i, 1);

           
            if (gameState.lives <= 0) {
                gameOver();
                return;
            }
        }
    }

    requestAnimationFrame(updateGame);
}


function gameOver() {
    gameState.isGameOver = true;
    clearInterval(spawnTimerInterval);
    
   
    updateHighscore();

    
    uiTitle.textContent = "GAME OVER";
    uiScoreFinal.textContent = `Score final : ${gameState.score}`;
    startBtn.textContent = "REJOUER";
    

    statsContainer.classList.remove('hidden');
    uiScreen.classList.remove('hidden');
}