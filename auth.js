// 로그인 상태 확인
function checkLoginStatus() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// 로그인/로그아웃 버튼 처리
function handleLoginButton() {
    if (checkLoginStatus()) {
        // 로그아웃 처리
        if (confirm('로그아웃하시겠습니까?')) {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userEmail');
            updateLoginButton();
            updateLoginStatus();
            alert('로그아웃되었습니다.');
            // 로그아웃 후 메인 페이지로 이동
            window.location.href = 'index.html';
        }
    } else {
        // 로그인 페이지로 이동
        window.location.href = 'login.html';
    }
}

// 로그인 버튼 상태 업데이트
function updateLoginButton() {
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        if (checkLoginStatus()) {
            loginBtn.textContent = '로그아웃';
            loginBtn.onclick = handleLoginButton;
        } else {
            loginBtn.textContent = '로그인';
            loginBtn.onclick = handleLoginButton;
        }
    }
}

// 로그인 상태 표시 업데이트
function updateLoginStatus() {
    const loginStatus = document.getElementById('login-status');
    const userEmail = document.getElementById('user-email');
    
    if (loginStatus && userEmail) {
        if (checkLoginStatus()) {
            const email = localStorage.getItem('userEmail');
            userEmail.textContent = email;
            loginStatus.style.display = 'block';
        } else {
            loginStatus.style.display = 'none';
        }
    }
}

// 페이지 로드 시 로그인 상태 확인
document.addEventListener('DOMContentLoaded', function() {
    updateLoginButton();
    updateLoginStatus();
}); 