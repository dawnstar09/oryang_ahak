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

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {
    const attendanceBtn = document.getElementById('attendanceBtn');
    const dates = document.querySelectorAll('.date');
    const scoreDiv = document.getElementById('attendance-score');
    const ORYANG_MARK_URL = 'https://files.oopy.io/daeshin-seal-2025-06-11.png';
    
    let currentUser = null;
    let attendanceData = {};

    // 로그인 상태 확인
    auth.onAuthStateChanged((user) => {
        currentUser = user;
        const loginBtn = document.querySelector('.login-btn');
        const welcomeMessage = document.getElementById('welcomeMessage');
        
        if (user) {
            // 로그인된 사용자의 출석 데이터 로드
            loadAttendanceData();
            attendanceBtn.disabled = false;
            attendanceBtn.style.opacity = '1';
            
            // 로그인 버튼 업데이트
            if (loginBtn) {
                loginBtn.textContent = '로그아웃';
                loginBtn.onclick = () => {
                    auth.signOut().then(() => {
                        // 로그아웃 성공 메시지 표시
                        const logoutMsg = document.createElement('div');
                        logoutMsg.style.cssText = 'position:fixed;top:24px;left:50%;transform:translateX(-50%);background:#c94c4c;color:#fff;padding:0.8em 2em;border-radius:8px;font-size:1.1rem;z-index:2000;box-shadow:0 2px 8px rgba(44,125,102,0.12);font-weight:bold;';
                        logoutMsg.textContent = '로그아웃이 되었습니다!';
                        document.body.appendChild(logoutMsg);
                        
                        setTimeout(() => {
                            logoutMsg.remove();
                            window.location.reload();
                        }, 1500);
                    }).catch((error) => {
                        console.error('로그아웃 오류:', error);
                    });
                };
            }
            
            // 환영 메시지 표시 - Firestore에서 사용자 이름 가져오기
            if (welcomeMessage) {
                // Firestore에서 사용자 정보 가져오기
                db.collection('users').doc(user.uid).get().then((doc) => {
                    if (doc.exists && doc.data().name) {
                        welcomeMessage.textContent = `${doc.data().name}님 환영합니다!`;
                    } else {
                        // Firestore에 이름이 없으면 displayName 사용
                        const displayName = user.displayName || user.email.split('@')[0];
                        welcomeMessage.textContent = `${displayName}님 환영합니다!`;
                    }
                    welcomeMessage.classList.add('show');
                }).catch((error) => {
                    console.error('사용자 정보 가져오기 오류:', error);
                    // 오류 시 displayName 사용
                    const displayName = user.displayName || user.email.split('@')[0];
                    welcomeMessage.textContent = `${displayName}님 환영합니다!`;
                    welcomeMessage.classList.add('show');
                });
            }
        } else {
            // 로그인되지 않은 경우
            attendanceBtn.disabled = true;
            attendanceBtn.style.opacity = '0.5';
            scoreDiv.textContent = '로그인 후 출석체크를 이용해주세요.';
            
            // 로그인 버튼 업데이트
            if (loginBtn) {
                loginBtn.textContent = '로그인';
                loginBtn.onclick = () => {
                    window.location.href = 'login.html';
                };
            }
            
            // 환영 메시지 숨기기
            if (welcomeMessage) {
                welcomeMessage.classList.remove('show');
            }
        }
    });

    // 출석 데이터 로드
    async function loadAttendanceData() {
        if (!currentUser) return;
        
        try {
            const docRef = db.collection('users').doc(currentUser.uid);
            const doc = await docRef.get();
            
            if (doc.exists) {
                attendanceData = doc.data().attendance || {};
                updateCalendarDisplay();
                updateScore();
            }
        } catch (error) {
            console.error('출석 데이터 로드 오류:', error);
        }
    }

    // 캘린더 표시 업데이트
    function updateCalendarDisplay() {
        dates.forEach((date, index) => {
            const dateKey = `7/${9 + index}`; // 7/9부터 7/15까지
            const stampDiv = date.querySelector('.stamp-img');
            
            if (attendanceData[dateKey]) {
                date.classList.add('checked');
                // 체크 표시 추가
                stampDiv.innerHTML = '<span style="color: #2E7D66; font-size: 24px; font-weight: bold;">✓</span>';
                stampDiv.style.background = '';
                stampDiv.style.opacity = '1';
                stampDiv.style.visibility = 'visible';
            } else {
                date.classList.remove('checked');
                stampDiv.innerHTML = '';
                stampDiv.style.background = '';
                stampDiv.style.opacity = '0';
            }
        });
    }

    // 점수 업데이트
    function updateScore() {
        const checkedCount = Object.keys(attendanceData).length;
        scoreDiv.textContent = `우리반 출석 횟수: ${checkedCount}점`;
    }

    // 오늘 날짜 확인
    function getTodayDate() {
        const today = new Date();
        const month = today.getMonth() + 1;
        const day = today.getDate();
        return `${month}/${day}`;
    }

    // 출석체크 버튼 클릭 이벤트
    attendanceBtn.addEventListener('click', async () => {
        if (!currentUser) {
            alert('로그인 후 출석체크를 이용해주세요.');
            return;
        }

        const today = getTodayDate();
        
        // 오늘이 캘린더 범위 내에 있는지 확인 (7/9 ~ 7/15)
        const validDates = ['7/9', '7/10', '7/11', '7/12', '7/13', '7/14', '7/15'];
        if (!validDates.includes(today)) {
            alert('출석체크는 7월 9일부터 15일까지만 가능합니다.');
            return;
        }

        // 이미 오늘 출석체크를 했는지 확인
        if (attendanceData[today]) {
            alert('오늘은 이미 출석체크를 완료했습니다.');
            return;
        }

        try {
            // Firestore에 출석 데이터 저장
            const userRef = db.collection('users').doc(currentUser.uid);
            attendanceData[today] = true;
            
            await userRef.set({
                attendance: attendanceData,
                lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });

            // 캘린더 업데이트
            updateCalendarDisplay();
            updateScore();
            
            alert('출석체크가 완료되었습니다!');
            
        } catch (error) {
            console.error('출석체크 오류:', error);
            alert('출석체크 중 오류가 발생했습니다.');
        }
    });

    // 페이지 로드 시 점수 표시
    updateScore();
}); 