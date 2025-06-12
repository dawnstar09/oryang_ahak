document.addEventListener('DOMContentLoaded', () => {
    // Figma 카드 뒤집기 기능
    const cards = document.querySelectorAll('.figma-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
    
    // 로그인 상태 확인 및 UI 업데이트
    checkLoginStatus();
    
    // 모달 외부 클릭 시 닫기
    const loginModal = document.getElementById('login-modal');
    if (loginModal) {
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                closeLoginModal();
            }
        });
    }
    
    // ESC 키로 모달 닫기
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLoginModal();
        }
    });
});

// 로그인 상태 확인
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginBtn = document.querySelector('.login-btn');
    
    if (loginBtn) {
        if (isLoggedIn) {
            loginBtn.textContent = '로그아웃';
            loginBtn.onclick = logout;
        } else {
            loginBtn.textContent = '로그인';
            loginBtn.onclick = showLoginModal;
        }
    }
    
    return isLoggedIn;
}

// 로그인 모달 표시
function showLoginModal() {
    const modal = document.getElementById('login-modal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // 스크롤 방지
    }
}

// 로그인 모달 닫기
function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // 스크롤 복원
    }
}

// 구글 로그인 처리
function googleLogin() {
    // 로딩 상태 표시
    const loginBtn = document.querySelector('.google-login-btn');
    const originalText = loginBtn.innerHTML;
    loginBtn.innerHTML = '<div class="loading-spinner"></div> 로그인 중...';
    loginBtn.disabled = true;
    
    // 구글 로그인 시뮬레이션 (실제 구현 시에는 Google OAuth API 사용)
    setTimeout(() => {
        // 로그인 성공 시뮬레이션
        alert('구글 로그인이 완료되었습니다! 🎉\n\n실제 구현 시에는 Google OAuth 2.0을 사용하여 인증을 처리합니다.');
        
        // 로그인 상태 저장
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', 'user@example.com'); // 실제로는 구글에서 받은 이메일
        
        // 로그인 버튼 텍스트 변경
        const loginBtnNav = document.querySelector('.login-btn');
        if (loginBtnNav) {
            loginBtnNav.textContent = '로그아웃';
            loginBtnNav.onclick = logout;
        }
        
        // 모달 닫기
        closeLoginModal();
        
        // 버튼 원래 상태로 복원
        loginBtn.innerHTML = originalText;
        loginBtn.disabled = false;
        
    }, 2000);
}

// 로그아웃 처리
function logout() {
    if (confirm('로그아웃하시겠습니까?')) {
        // 로그인 상태 제거
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        
        const loginBtnNav = document.querySelector('.login-btn');
        if (loginBtnNav) {
            loginBtnNav.textContent = '로그인';
            loginBtn.onclick = showLoginModal;
        }
        alert('로그아웃되었습니다.');
        
        // 현재 페이지가 보호된 페이지라면 로그인 화면으로 리다이렉트
        if (isProtectedPage()) {
            showLoginRequiredScreen();
        }
    }
}

// 보호된 페이지인지 확인
function isProtectedPage() {
    const currentPage = window.location.pathname;
    const protectedPages = ['/goldenbell.html', '/game-level.html', '/attendance.html'];
    return protectedPages.some(page => currentPage.includes(page));
}

// 로그인 필요 화면 표시
function showLoginRequiredScreen() {
    const mainContent = document.querySelector('main') || document.body;
    mainContent.innerHTML = `
        <div class="login-required-container">
            <div class="login-required-content">
                <div class="login-required-icon">🔒</div>
                <h1 class="login-required-title">로그인이 필요합니다</h1>
                <p class="login-required-description">
                    이 페이지를 이용하려면 로그인이 필요합니다.<br>
                    아래 버튼을 클릭하여 로그인해주세요.
                </p>
                <button class="login-required-btn" onclick="showLoginModal()">
                    로그인하기
                </button>
            </div>
        </div>
    `;
}

// 페이지 로드 시 인증 확인
function checkAuthentication() {
    if (isProtectedPage() && !checkLoginStatus()) {
        showLoginRequiredScreen();
        return false;
    }
    return true;
}

// 페이지 이동 시 인증 확인
function navigateWithAuth(url) {
    if (checkLoginStatus()) {
        window.location.href = url;
    } else {
        showLoginRequiredScreen();
        showLoginModal();
    }
} 