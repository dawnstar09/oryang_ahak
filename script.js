import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Firebase 설정 및 초기화
const firebaseConfig = {
    apiKey: "AIzaSyAgUzWj1VMSOhTuYq5Y_-ln-1L_Foqd6aE",
    authDomain: "wordup-4bce9.firebaseapp.com",
    projectId: "wordup-4bce9",
    storageBucket: "wordup-4bce9.appspot.com",
    messagingSenderId: "541338870267",
    appId: "1:541338870267:web:7fcf9d0c6e20a3e6e82b5e",
    databaseURL: "https://wordup-4bce9-default-rtdb.asia-southeast1.firebasedatabase.app/"
};

// Firebase 초기화
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth();

    // 로그인 상태 변경 감지
    auth.onAuthStateChanged((user) => {
        updateLoginButton(user);
    });
}

// 로그인/로그아웃 버튼 업데이트
function updateLoginButton(user) {
    const loginBtn = document.querySelector('.login-btn');
    if (!loginBtn) return;

    if (user) {
        // 로그인된 상태
        loginBtn.textContent = '로그아웃';
        loginBtn.onclick = () => {
            firebase.auth().signOut().then(() => {
                showMessage('로그아웃이 되었습니다!');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }).catch((error) => {
                console.error('로그아웃 오류:', error);
            });
        };
    } else {
        // 로그인되지 않은 상태
        loginBtn.textContent = '로그인';
        loginBtn.onclick = () => {
            window.location.href = 'login.html';
        };
    }
}

// 메시지 표시 함수
function showMessage(message) {
    // 기존 메시지 제거
    const existingMessage = document.querySelector('.auth-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // 새 메시지 생성
    const messageDiv = document.createElement('div');
    messageDiv.className = 'auth-message';
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: #2E7D66;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(messageDiv);

    // 1.5초 후 메시지 제거
    setTimeout(() => {
        messageDiv.remove();
    }, 1500);
}

document.addEventListener('DOMContentLoaded', () => {
    // Figma 카드 뒤집기 기능
    const cards = document.querySelectorAll('.figma-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    // URL 해시 확인 (로그인 페이지에서 리다이렉트된 경우)
    if (window.location.hash === '#login') {
        showMessage('로그인이 되었습니다!');
        // 해시 제거
        history.replaceState(null, null, window.location.pathname);
    }
});

// 페이지 이동 함수
function navigateWithAuth(url) {
    window.location.href = url;
} 