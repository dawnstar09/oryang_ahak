// 로컬 스토리지에서 단어장 데이터를 가져오는 함수
function getDictionaryData() {
    const data = localStorage.getItem('dictionary');
    return data ? JSON.parse(data) : [];
}

// 단어장 데이터를 로컬 스토리지에 저장하는 함수
function saveDictionaryData(data) {
    localStorage.setItem('dictionary', JSON.stringify(data));
}

// 단어 목록을 화면에 표시하는 함수
function displayWordList(words) {
    const wordList = document.getElementById('wordList');
    wordList.innerHTML = '';

    // 단어 수 표시 업데이트
    document.getElementById('totalWords').textContent = words.length;

    words.forEach(word => {
        const li = document.createElement('li');
        li.textContent = word.term;
        li.addEventListener('click', () => {
            // 이전에 선택된 항목의 active 클래스 제거
            document.querySelectorAll('#wordList li').forEach(item => {
                item.classList.remove('active');
            });
            // 현재 항목에 active 클래스 추가
            li.classList.add('active');
            displayWordDetail(word);
        });
        wordList.appendChild(li);
    });

    // 첫 번째 단어가 있다면 자동으로 선택
    if (words.length > 0) {
        wordList.firstChild.click();
    }
}

// 단어 상세 정보를 화면에 표시하는 함수
function displayWordDetail(word) {
    const wordDetail = document.getElementById('wordDetail');
    wordDetail.innerHTML = `
        <h3>${word.term}</h3>
        <p><strong>의미:</strong> ${word.meaning}</p>
        <p><strong>예문:</strong> ${word.example ? word.example : '예문이 없습니다.'}</p>
        <p><strong>장르:</strong> ${word.category ? word.category : '장르 정보 없음'}</p>
    `;
}

// CSV 파일에서 단어 데이터를 읽어오는 함수
async function loadWordDataFromCSV() {
    try {
        const response = await fetch('WordUp_list.csv');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const csvText = await response.text();
        
        // CSV 파싱 (쉼표가 포함된 필드 처리)
        const lines = csvText.split('\n');
        const wordData = [];
        
        // 첫 번째 줄(헤더)를 제외하고 데이터 처리
        for (let i = 1; i < lines.length; i++) {
            if (lines[i].trim() === '') continue; // 빈 줄 건너뛰기
            
            // 쉼표가 포함된 필드를 올바르게 파싱
            let values = [];
            let current = '';
            let inQuotes = false;
            
            for (let j = 0; j < lines[i].length; j++) {
                const char = lines[i][j];
                if (char === '"') {
                    inQuotes = !inQuotes;
                } else if (char === ',' && !inQuotes) {
                    values.push(current.trim());
                    current = '';
                } else {
                    current += char;
                }
            }
            values.push(current.trim()); // 마지막 값 추가
            
            // 단어, 의미, 장르, 예문 순서로 저장
            if (values.length >= 4) {
                wordData.push({
                    term: values[0].replace(/"/g, ''),
                    meaning: values[1].replace(/"/g, ''),
                    category: values[2].replace(/"/g, ''),
                    example: values[3].replace(/"/g, '')
                });
            } else if (values.length >= 3) {
                wordData.push({
                    term: values[0].replace(/"/g, ''),
                    meaning: values[1].replace(/"/g, ''),
                    category: values[2].replace(/"/g, ''),
                    example: ''
                });
            }
        }
        
        console.log('로드된 단어 수:', wordData.length);
        return wordData;
    } catch (error) {
        console.error('CSV 파일을 읽는 중 오류가 발생했습니다:', error);
        return [];
    }
}

// 전역 변수
let currentLevel = null;
let currentCategory = null;

// 필터링된 단어 목록 가져오기
function getFilteredWords() {
    let words = getDictionaryData();
    
    // 난이도 필터링
    if (currentLevel) {
        words = words.filter(word => word.level === currentLevel);
    }
    
    // 카테고리(장르) 필터링
    if (currentCategory) {
        words = words.filter(word => word.category === currentCategory);
    }
    
    return words;
}

// 검색 기능
function searchWord(query) {
    if (!query.trim()) {
        displayWordList(getFilteredWords());
        return;
    }

    const words = getDictionaryData().filter(word => 
        word.term.includes(query) || 
        word.meaning.includes(query) || 
        word.example.includes(query) || 
        word.memo.includes(query)
    );

    if (words.length === 0) {
        alert('검색 결과가 없습니다.');
    } else {
        displayWordList(words);
    }
}

// 이벤트 리스너 설정
document.addEventListener('DOMContentLoaded', async () => {
    try {
        // CSV 파일에서 데이터 로드
        const wordData = await loadWordDataFromCSV();
        
        if (wordData.length === 0) {
            console.error('CSV 파일에서 데이터를 읽어올 수 없습니다.');
            return;
        }
        
        // 로컬 스토리지 초기화 및 CSV 데이터 로드
        localStorage.clear();
        saveDictionaryData(wordData);
        
        // 초기 단어 목록 표시
        displayWordList(getFilteredWords());
        
        console.log('단어 데이터 로드 완료:', wordData.length, '개');
        
        // 장르별 필터 버튼 생성
        createFilterButtons(wordData);
        
    } catch (error) {
        console.error('데이터 로드 중 오류:', error);
    }

    // 난이도 선택 버튼 이벤트
    const difficultyButtons = document.querySelectorAll('.difficulty-btn');
    difficultyButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 같은 버튼을 다시 클릭한 경우
            if (button.classList.contains('active')) {
                button.classList.remove('active');
                currentLevel = null;
            } else {
                // 다른 버튼의 선택 제거
                difficultyButtons.forEach(btn => btn.classList.remove('active'));
                // 현재 버튼 선택
                button.classList.add('active');
                currentLevel = button.dataset.level;
            }
            
            const filteredWords = getFilteredWords();
            displayWordList(filteredWords);
        });
    });



    // 검색 기능
    const searchInput = document.getElementById('wordSearch');
    const searchBtn = document.getElementById('searchBtn');

    searchBtn.addEventListener('click', () => {
        searchWord(searchInput.value);
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchWord(searchInput.value);
        }
    });

    // 정렬 기능
    // const sortAlphabetically = document.getElementById('sortAlphabetically');
    // const sortByDate = document.getElementById('sortByDate');

    // sortAlphabetically.addEventListener('click', () => {
    //     const words = getFilteredWords();
    //     words.sort((a, b) => a.term.localeCompare(b.term));
    //     displayWordList(words);
    // });

    // sortByDate.addEventListener('click', () => {
    //     const words = getFilteredWords();
    //     words.reverse();
    //     displayWordList(words);
    // });

    // 장르별 필터 버튼 이벤트 리스너
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            const category = e.target.dataset.category;
            
            // 모든 필터 버튼의 active 클래스 제거
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // 클릭된 버튼에 active 클래스 추가
            e.target.classList.add('active');
            
            // 카테고리 설정
            currentCategory = category === 'all' ? null : category;
            
            // 필터링된 단어 목록 표시
            const filteredWords = getFilteredWords();
            displayWordList(filteredWords);
        }
    });


}); 

// 장르별 필터 버튼 생성 함수
function createFilterButtons(wordData) {
    const filterButtonsContainer = document.getElementById('filterButtons');
    
    // 고유한 장르 목록 추출
    const categories = [...new Set(wordData.map(word => word.category))].sort();
    
    // "전체" 버튼 추가
    const allButton = document.createElement('button');
    allButton.className = 'filter-btn all-btn active';
    allButton.dataset.category = 'all';
    allButton.textContent = '전체';
    filterButtonsContainer.appendChild(allButton);
    
    // 각 장르별 버튼 생성
    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'filter-btn';
        button.dataset.category = category;
        button.textContent = category;
        filterButtonsContainer.appendChild(button);
    });
    
    console.log('생성된 장르 버튼:', categories.length, '개');
}