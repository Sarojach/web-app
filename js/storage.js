// データ保存ヘルパー - ブラウザにデータを保存

// データを保存する関数
function saveData(key, data) {
    // dataをJSON文字列に変換して保存
    localStorage.setItem(key, JSON.stringify(data));
}

// データを読み込む関数
function loadData(key) {
    // 保存されたデータを取得
    const data = localStorage.getItem(key);
    
    // データがない場合はnullを返す
    if (!data) {
        return null;
    }
    
    // JSON文字列をオブジェクトに変換して返す
    return JSON.parse(data);
}

// データを削除する関数
function deleteData(key) {
    localStorage.removeItem(key);
}

// すべてのデータをクリア
function clearAllData() {
    localStorage.clear();
}

// 使い方の例:
// saveData('students', students);  // 学生データを保存
// let students = loadData('students');  // 学生データを読み込み

// Navigation helper — chooses correct path depending on whether current page is inside /html/ folder
function navigateToPage(page) {
    try {
        const path = window.location.pathname.replace(/\\\\/g, '/');
        if (path.includes('/html/')) {
            // we're already in the html folder — navigate relative to current folder
            window.location.href = page;
        } else {
            // not in html folder — navigate into html folder
            window.location.href = 'html/' + page;
        }
    } catch (err) {
        // fallback
        window.location.href = 'html/' + page;
    }
}

// Expose helper globally
window.navigateToPage = navigateToPage;