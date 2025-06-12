// 게임 상태 관리
let currentMode = null;
let currentQuestionIndex = 0;
let score = 0;
let gameQuestions = [];
let isAdminLoggedIn = false;

// 관리자 비밀번호 (실제 운영 시에는 더 복잡한 비밀번호 사용 권장)
const ADMIN_PASSWORD = "0110";

// 문제 데이터 (나중에 사용자가 추가할 예정)
const MOCK_EXAM_WORDS = [
    { word: "사과", meaning: "빨간 과일", options: ["사과", "바나나", "오렌지", "포도"] },
    { word: "학교", meaning: "공부하는 곳", options: ["학교", "회사", "병원", "상점"] },
    { word: "친구", meaning: "함께 노는 사람", options: ["친구", "가족", "선생님", "이웃"] }
    // 나중에 더 많은 단어 추가 예정
];

const SCHOOL_WORDS = [
    { word: "학습", meaning: "지식을 배우는 것", options: ["학습", "놀이", "일", "휴식"] },
    { word: "시험", meaning: "실력을 평가하는 것", options: ["시험", "게임", "운동", "음악"] },
    { word: "성적", meaning: "학업의 결과", options: ["성적", "점수", "등급", "순위"] }
    // 나중에 더 많은 단어 추가 예정
];

// 디데이 설정 (2025년 7월 15일)
const TARGET_DATE = new Date('2025-07-15T00:00:00').getTime();

// 페이지 로드 시 실행
window.onload = function() {
    // 인증 확인
    if (!checkAuthentication()) {
        return; // 인증되지 않은 경우 함수 종료
    }
    
    // 디데이 타이머 시작
    startCountdown();
    
    // 엔터키 이벤트 리스너 추가
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && document.getElementById('answer-input') && document.getElementById('answer-input').style.display !== 'none') {
            submitAnswer();
        }
    });
    
    // 관리자 비밀번호 입력 필드에 엔터키 이벤트 추가
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && document.getElementById('admin-password')) {
            loginAdmin();
        }
    });
};

// 인증 확인 함수
function checkAuthentication() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
        showLoginRequiredScreen();
        return false;
    }
    return true;
}

// 로그인 필요 화면 표시
function showLoginRequiredScreen() {
    const container = document.querySelector('.container');
    if (container) {
        container.innerHTML = `
            <div class="login-required-container">
                <div class="login-required-content">
                    <div class="login-required-icon">🔒</div>
                    <h1 class="login-required-title">로그인이 필요합니다</h1>
                    <p class="login-required-description">
                        골든벨 게임을 이용하려면 로그인이 필요합니다.<br>
                        아래 버튼을 클릭하여 로그인해주세요.
                    </p>
                    <button class="login-required-btn" onclick="showLoginModal()">
                        로그인하기
                    </button>
                </div>
            </div>
        `;
    }
}

// 운영자 로그인 모달 표시
function showAdminLogin() {
    const modal = document.getElementById('login-modal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        document.getElementById('admin-password').focus();
    }
}

// 로그인 모달 표시 (일반 사용자용)
function showLoginModal() {
    const modal = document.getElementById('login-modal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// 로그인 모달 닫기
function closeAdminModal() {
    const modal = document.getElementById('login-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('admin-password').value = '';
    }
}

// 관리자 로그인 처리
function loginAdmin() {
    const password = document.getElementById('admin-password').value;
    
    if (password === ADMIN_PASSWORD) {
        isAdminLoggedIn = true;
        closeAdminModal();
        // 운영자 로그인 시 바로 게임 모드 선택 화면 표시
        showGameScreen();
    } else {
        alert('비밀번호가 올바르지 않습니다.');
        document.getElementById('admin-password').value = '';
        document.getElementById('admin-password').focus();
    }
}

// 디데이 타이머 함수
function startCountdown() {
    const countdownTimer = setInterval(function() {
        const now = new Date().getTime();
        const distance = TARGET_DATE - now;

        if (distance < 0 && !isAdminLoggedIn) {
            // 대회 시작 시간이 지났고 관리자가 로그인하지 않은 경우에만 게임 화면 표시
            clearInterval(countdownTimer);
            showGameScreen();
            return;
        }

        // 일, 시간, 분, 초 계산
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // 화면에 표시
        document.getElementById('days').textContent = days.toString().padStart(3, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }, 1000);
}

// 게임 화면 표시
function showGameScreen() {
    document.getElementById('countdown-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    
    // 게임 모드 선택 화면 표시
    showModeSelection();
}

// 게임 모드 선택 화면
function showModeSelection() {
    const gameScreen = document.getElementById('game-screen');
    gameScreen.innerHTML = `
        <div class="game-header">
            <h1>🎯 골든벨 게임</h1>
            <p>게임 모드를 선택하세요</p>
        </div>
        <div class="mode-selection">
            <div class="mode-card" onclick="startGame('mock')">
                <h2>📚 모의고사 단어 골든벨</h2>
                <p>수능/모의고사 단어로 실전 연습</p>
                <div class="mode-info">
                    <span>15문제 오지선다 + 5문제 단답형</span>
                </div>
            </div>
            <div class="mode-card" onclick="startGame('school')">
                <h2>🏫 내신 단어 골든벨</h2>
                <p>내신 대비 필수 단어로 도전</p>
                <div class="mode-info">
                    <span>15문제 오지선다 + 5문제 단답형</span>
                </div>
            </div>
        </div>
        <button onclick="goBackToCountdown()" class="back-button">← 돌아가기</button>
    `;
}

// 디데이 화면으로 돌아가기
function goBackToCountdown() {
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('countdown-screen').style.display = 'flex';
    isAdminLoggedIn = false; // 관리자 로그인 상태 해제
}

// 게임 시작
function startGame(mode) {
    currentMode = mode;
    currentQuestionIndex = 0;
    score = 0;
    
    // 게임 화면 초기화
    initializeGameScreen();
    
    // 문제 생성
    generateQuestions();
    
    // 첫 번째 문제 표시
    showQuestion();
}

// 게임 화면 초기화
function initializeGameScreen() {
    const gameScreen = document.getElementById('game-screen');
    const modeText = currentMode === 'mock' ? '모의고사 단어' : '내신 단어';
    
    gameScreen.innerHTML = `
        <div class="game-header">
            <h1>${modeText} 골든벨</h1>
            <div class="progress-info">
                <span id="question-counter">문제 1/20</span>
                <span id="score-display">점수: 0점</span>
            </div>
        </div>

        <div class="question-container">
            <div class="question-type" id="question-type">오지선다</div>
            <div class="question-text" id="question-text">문제가 여기에 표시됩니다.</div>
            
            <div class="options-container" id="options-container">
                <!-- 옵션들이 여기에 동적으로 추가됩니다 -->
            </div>
            
            <div class="short-answer-container" id="short-answer-container" style="display: none;">
                <input type="text" id="answer-input" placeholder="답을 입력하세요" maxlength="20">
                <button onclick="submitAnswer()">제출</button>
            </div>
        </div>

        <div class="result-container" id="result-container" style="display: none;">
            <div class="result-message" id="result-message"></div>
            <button onclick="nextQuestion()" id="next-button">다음 문제</button>
        </div>

        <div class="final-result" id="final-result" style="display: none;">
            <h2>🎉 게임 완료!</h2>
            <div class="final-score">
                <p>최종 점수: <span id="final-score">0</span>점</p>
                <p>정답률: <span id="accuracy">0</span>%</p>
                <p>등급: <span id="grade">C</span></p>
            </div>
            <button onclick="restartGame()">다시 시작</button>
            <button onclick="goBackToCountdown()">홈으로</button>
        </div>
    `;
}

// 문제 생성
function generateQuestions() {
    const words = currentMode === 'mock' ? MOCK_EXAM_WORDS : SCHOOL_WORDS;
    gameQuestions = [];
    
    // 15문제 오지선다 + 5문제 단답형으로 구성
    for (let i = 0; i < 15; i++) {
        if (i < words.length) {
            gameQuestions.push({
                type: 'multiple',
                word: words[i].word,
                meaning: words[i].meaning,
                options: words[i].options
            });
        }
    }
    
    // 단답형 문제 추가 (예시)
    for (let i = 0; i < 5; i++) {
        if (i < words.length) {
            gameQuestions.push({
                type: 'short',
                word: words[i].word,
                meaning: words[i].meaning
            });
        }
    }
    
    // 문제 순서 섞기
    gameQuestions.sort(() => Math.random() - 0.5);
}

// 문제 표시
function showQuestion() {
    if (currentQuestionIndex >= gameQuestions.length) {
        showFinalResult();
        return;
    }
    
    const question = gameQuestions[currentQuestionIndex];
    
    // 진행 상황 업데이트
    document.getElementById('question-counter').textContent = `문제 ${currentQuestionIndex + 1}/20`;
    document.getElementById('score-display').textContent = `점수: ${score}점`;
    
    // 문제 타입 표시
    document.getElementById('question-type').textContent = question.type === 'multiple' ? '오지선다' : '단답형';
    
    // 문제 텍스트 표시
    document.getElementById('question-text').textContent = question.meaning;
    
    // 결과 컨테이너 숨기기
    document.getElementById('result-container').style.display = 'none';
    
    if (question.type === 'multiple') {
        // 오지선다 문제
        document.getElementById('options-container').style.display = 'grid';
        document.getElementById('short-answer-container').style.display = 'none';
        
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.onclick = () => selectOption(index);
            optionsContainer.appendChild(optionElement);
        });
    } else {
        // 단답형 문제
        document.getElementById('options-container').style.display = 'none';
        document.getElementById('short-answer-container').style.display = 'flex';
        document.getElementById('answer-input').value = '';
        document.getElementById('answer-input').focus();
    }
}

// 옵션 선택
function selectOption(optionIndex) {
    const question = gameQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    
    // 모든 옵션 클릭 비활성화
    options.forEach(option => {
        option.style.pointerEvents = 'none';
    });
    
    const selectedOption = options[optionIndex];
    const correctAnswer = question.word;
    const selectedAnswer = question.options[optionIndex];
    
    if (selectedAnswer === correctAnswer) {
        selectedOption.classList.add('correct');
        score += 5;
        showResult(true, '정답입니다! 🎉');
    } else {
        selectedOption.classList.add('incorrect');
        // 정답 옵션 표시
        options.forEach((option, index) => {
            if (question.options[index] === correctAnswer) {
                option.classList.add('correct');
            }
        });
        showResult(false, `틀렸습니다. 정답은 "${correctAnswer}"입니다.`);
    }
}

// 답안 제출 (단답형)
function submitAnswer() {
    const question = gameQuestions[currentQuestionIndex];
    const userAnswer = document.getElementById('answer-input').value.trim();
    const correctAnswer = question.word;
    
    if (userAnswer === '') {
        alert('답을 입력해주세요.');
        return;
    }
    
    if (userAnswer === correctAnswer) {
        score += 5;
        showResult(true, '정답입니다! 🎉');
    } else {
        showResult(false, `틀렸습니다. 정답은 "${correctAnswer}"입니다.`);
    }
}

// 결과 표시
function showResult(isCorrect, message) {
    const resultContainer = document.getElementById('result-container');
    const resultMessage = document.getElementById('result-message');
    const nextButton = document.getElementById('next-button');
    
    resultMessage.textContent = message;
    resultMessage.className = `result-message ${isCorrect ? 'correct' : 'incorrect'}`;
    
    if (currentQuestionIndex >= gameQuestions.length - 1) {
        nextButton.textContent = '결과 보기';
    }
    
    resultContainer.style.display = 'block';
}

// 다음 문제
function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

// 최종 결과 표시
function showFinalResult() {
    const accuracy = Math.round((score / 100) * 100);
    let grade = 'C';
    
    if (score >= 90) grade = 'A+';
    else if (score >= 80) grade = 'A';
    else if (score >= 70) grade = 'B+';
    else if (score >= 60) grade = 'B';
    else if (score >= 50) grade = 'C+';
    
    document.getElementById('final-score').textContent = score;
    document.getElementById('accuracy').textContent = accuracy;
    document.getElementById('grade').textContent = grade;
    
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('result-container').style.display = 'none';
    document.getElementById('final-result').style.display = 'block';
}

// 게임 재시작
function restartGame() {
    showModeSelection();
}

// 홈으로 돌아가기
function goHome() {
    goBackToCountdown();
} 