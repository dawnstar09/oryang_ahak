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
const db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {
    const rankingTabs = document.querySelectorAll('.ranking-tab');
    const rankingTable = document.querySelector('.ranking-table tbody');
    let currentLevel = 'easy';

    // 랭킹 탭 클릭 이벤트
    rankingTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // 활성 탭 변경
            rankingTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // 레벨 변경
            currentLevel = tab.dataset.level;
            
            // 해당 레벨의 랭킹 로드
            loadRanking(currentLevel);
        });
    });

    // 랭킹 데이터 로드
    async function loadRanking(level) {
        try {
            const rankingRef = db.collection('gameRankings').doc(level);
            const doc = await rankingRef.get();
            
            if (doc.exists) {
                const rankings = doc.data().rankings || [];
                displayRanking(rankings);
            } else {
                // 데이터가 없으면 빈 테이블 표시
                displayRanking([]);
            }
        } catch (error) {
            console.error('랭킹 로드 오류:', error);
            displayRanking([]);
        }
    }

    // 랭킹 표시
    function displayRanking(rankings) {
        rankingTable.innerHTML = '';
        
        if (rankings.length === 0) {
            // 기록이 없을 때
            const row = document.createElement('tr');
            row.innerHTML = `
                <td colspan="3" style="text-align: center; color: #999; padding: 2rem;">
                    아직 기록이 없습니다.
                </td>
            `;
            rankingTable.appendChild(row);
            return;
        }

        // 최단 기록 순으로 정렬
        rankings.sort((a, b) => a.time - b.time);
        
        // 상위 10개만 표시
        rankings.slice(0, 10).forEach((record, index) => {
            const row = document.createElement('tr');
            const minutes = Math.floor(record.time / 60);
            const seconds = record.time % 60;
            const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            
            row.innerHTML = `
                <td>${record.studentId}</td>
                <td>${record.name}</td>
                <td>${timeString}</td>
            `;
            rankingTable.appendChild(row);
        });
    }

    // 게임 완료 시 기록 저장 (game.js에서 호출될 함수)
    window.saveGameRecord = async function(level, time, studentId, name) {
        try {
            const rankingRef = db.collection('gameRankings').doc(level);
            const doc = await rankingRef.get();
            
            let rankings = [];
            if (doc.exists) {
                rankings = doc.data().rankings || [];
            }
            
            // 새 기록 추가
            rankings.push({
                studentId: studentId,
                name: name,
                time: time,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            });
            
            // 최단 기록 순으로 정렬
            rankings.sort((a, b) => a.time - b.time);
            
            // 상위 50개만 유지
            rankings = rankings.slice(0, 50);
            
            // Firestore에 저장
            await rankingRef.set({
                rankings: rankings,
                lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
            });
            
            console.log('게임 기록 저장 완료');
        } catch (error) {
            console.error('게임 기록 저장 오류:', error);
        }
    };

    // 초기 랭킹 로드
    loadRanking(currentLevel);
}); 