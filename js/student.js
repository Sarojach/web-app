// 学生ダッシュボード - 初心者向け簡単バージョン

// 学生の出席データ（例）
let myAttendance = [
    { date: '2024-12-10', subject: '数学', status: 'present' },
    { date: '2024-12-09', subject: '物理', status: 'present' },
    { date: '2024-12-08', subject: '化学', status: 'absent' },
    { date: '2024-12-07', subject: '英語', status: 'present' }
];

// ノートデータ（例）
let notes = [
    { id: 1, title: '微積分の基礎', subject: '数学', author: '山田教授' },
    { id: 2, title: '力学入門', subject: '物理', author: '佐藤教授' }
];

// 書籍データ（例）
let books = [
    { id: 1, title: 'プログラミング入門', author: '田中一郎', subject: '情報科学' },
    { id: 2, title: '微積分学', author: '山本花子', subject: '数学' }
];

// アップロードしたノート
let myNotes = [];

// ページが読み込まれたら実行
window.onload = function() {
    showProfile();
    showAttendance();
    showNotes();
    showBooks();
};

// タブ切り替え
document.querySelectorAll('.menu-item').forEach(function(item) {
    item.onclick = function() {
        // 全てのタブを非表示
        document.querySelectorAll('.menu-item').forEach(function(m) {
            m.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(function(t) {
            t.classList.remove('active');
        });
        
        // 選択したタブを表示
        this.classList.add('active');
        let tabName = this.getAttribute('data-tab');
        document.getElementById(tabName).classList.add('active');
    };
});

// プロフィール表示
function showProfile() {
    document.getElementById('studentName').textContent = '田中太郎';
    document.getElementById('profileName').textContent = '田中太郎';
    document.getElementById('profileEmail').textContent = 'tanaka@example.com';
    document.getElementById('profileClass').textContent = 'クラス: CS101';
    
    // 出席率計算
    let present = 0;
    for (let i = 0; i < myAttendance.length; i++) {
        if (myAttendance[i].status === 'present') {
            present = present + 1;
        }
    }
    let rate = (present / myAttendance.length * 100).toFixed(1);
    document.getElementById('profileAttendance').textContent = rate + '%';
    document.getElementById('profileClasses').textContent = myAttendance.length;
}

// 出席状況表示
function showAttendance() {
    // 出席/欠席をカウント
    let present = 0;
    let absent = 0;
    
    for (let i = 0; i < myAttendance.length; i++) {
        if (myAttendance[i].status === 'present') {
            present++;
        } else {
            absent++;
        }
    }
    
    // 画面に表示
    document.getElementById('presentCount').textContent = present;
    document.getElementById('absentCount').textContent = absent;
    
    let percentage = (present / myAttendance.length * 100).toFixed(1);
    document.getElementById('attendancePercentage').textContent = percentage + '%';
    
    // テーブルに表示
    let html = '';
    for (let i = 0; i < myAttendance.length; i++) {
        let record = myAttendance[i];
        let statusText = record.status === 'present' ? '出席' : '欠席';
        let statusClass = 'status-' + record.status;
        
        html += '<tr>';
        html += '<td>' + record.date + '</td>';
        html += '<td>' + record.subject + '</td>';
        html += '<td><span class="' + statusClass + '">' + statusText + '</span></td>';
        html += '</tr>';
    }
    
    document.getElementById('attendanceTable').innerHTML = html;
}

// QRスキャナーを開く
function openQRScanner() {
    document.getElementById('qrScanArea').classList.remove('hidden');
}

// QR出席送信
function submitQRAttendance() {
    let code = document.getElementById('qrCodeInput').value;
    
    if (code === '') {
        alert('QRコードを入力してください。');
        return;
    }
    
    // 新しい出席を追加
    let today = new Date().toISOString().split('T')[0];
    myAttendance.unshift({
        date: today,
        subject: 'QR出席',
        status: 'present'
    });
    
    // 画面を更新
    showAttendance();
    showProfile();
    
    alert('出席が記録されました！');
    document.getElementById('qrCodeInput').value = '';
    document.getElementById('qrScanArea').classList.add('hidden');
}

// 時間割表示
document.querySelector('[data-tab="timetable"]').onclick = function() {
    document.querySelectorAll('.menu-item').forEach(function(m) {
        m.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(function(t) {
        t.classList.remove('active');
    });
    
    this.classList.add('active');
    document.getElementById('timetable').classList.add('active');
    
    let html = '<table style="width:100%; background:white; padding:20px; border-radius:10px;">';
    html += '<tr><th>曜日</th><th>時間</th><th>科目</th><th>教師</th><th>教室</th></tr>';
    html += '<tr><td>月</td><td>09:00-10:30</td><td>数学</td><td>山田教授</td><td>A101</td></tr>';
    html += '<tr><td>月</td><td>10:45-12:15</td><td>物理</td><td>佐藤教授</td><td>B202</td></tr>';
    html += '<tr><td>火</td><td>09:00-10:30</td><td>化学</td><td>鈴木教授</td><td>C303</td></tr>';
    html += '</table>';
    
    document.getElementById('timetableView').innerHTML = html;
};

// ノート表示
function showNotes() {
    let html = '';
    
    for (let i = 0; i < notes.length; i++) {
        let note = notes[i];
        html += '<div class="card">';
        html += '<div class="card-image" style="display:flex; align-items:center; justify-content:center; font-size:4em;">📄</div>';
        html += '<div class="card-content">';
        html += '<h3>' + note.title + '</h3>';
        html += '<p><strong>科目:</strong> ' + note.subject + '</p>';
        html += '<p><strong>教授:</strong> ' + note.author + '</p>';
        html += '<button class="btn-secondary" onclick="alert(\'ダウンロードしています...\')">ダウンロード</button>';
        html += '</div>';
        html += '</div>';
    }
    
    document.getElementById('notesGrid').innerHTML = html;
}

// 書籍表示
function showBooks() {
    let html = '';
    
    for (let i = 0; i < books.length; i++) {
        let book = books[i];
        html += '<div class="card">';
        html += '<div class="card-image" style="background:#667eea; display:flex; align-items:center; justify-content:center; font-size:4em;">📚</div>';
        html += '<div class="card-content">';
        html += '<h3>' + book.title + '</h3>';
        html += '<p><strong>著者:</strong> ' + book.author + '</p>';
        html += '<p><strong>科目:</strong> ' + book.subject + '</p>';
        html += '</div>';
        html += '</div>';
    }
    
    document.getElementById('booksGrid').innerHTML = html;
}

// ノートアップロード
document.getElementById('studentNotesForm').onsubmit = function(e) {
    e.preventDefault(); // ページリロード防止
    
    // 入力値を取得
    let subject = document.getElementById('noteSubject').value;
    let title = document.getElementById('noteTitle').value;
    let description = document.getElementById('noteDescription').value;
    
    // 新しいノートを追加
    myNotes.push({
        subject: subject,
        title: title,
        description: description,
        date: new Date().toISOString().split('T')[0]
    });
    
    // マイノート表示
    let html = '';
    for (let i = 0; i < myNotes.length; i++) {
        let note = myNotes[i];
        html += '<div class="card">';
        html += '<div class="card-image" style="display:flex; align-items:center; justify-content:center; font-size:4em;">📄</div>';
        html += '<div class="card-content">';
        html += '<h3>' + note.title + '</h3>';
        html += '<p><strong>科目:</strong> ' + note.subject + '</p>';
        html += '<p>' + note.description + '</p>';
        html += '<p><small>アップロード日: ' + note.date + '</small></p>';
        html += '</div>';
        html += '</div>';
    }
    document.getElementById('myNotesGrid').innerHTML = html;
    
    alert('ノートがアップロードされました！');
    this.reset(); // フォームをクリア
};

// ログアウト
function logout() {
    if (confirm('ログアウトしますか？')) {
        navigateToPage('index.html');
    }
} 