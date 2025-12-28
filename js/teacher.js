// 教師ダッシュボード - 初心者向け簡単バージョン

// 学生データ
let students = [];
let attendance = [];
let myNotes = [];
let announcements = [];
let books = [];

// QRコード情報
let currentQR = null;
let qrTimer = null;

// ページ読み込み時
window.onload = function() {
    loadTeacherPage();
};

async function loadTeacherPage() {
    try {
        const [st, a, b] = await Promise.all([
            storage.get('students'),
            storage.get('attendance'),
            storage.get('books')
        ]);

        students = st || [];
        attendance = a || [];
        books = b || [];

        document.getElementById('teacherName').textContent = '教師';
    } catch (err) {
        console.error('読み込み失敗', err);
    }
}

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

// QRコード生成ボタン
document.getElementById('qrGenerateForm').onsubmit = function(e) {
    e.preventDefault(); // ページリロード防止
    
    // 入力値を取得
    let subject = document.getElementById('qrSubject').value;
    let date = document.getElementById('qrDate').value;
    let duration = document.getElementById('qrDuration').value;
    
    // ランダムなQRコードを生成
    let code = 'QR' + Math.random().toString(36).substr(2, 8).toUpperCase();
    
    // QRコード情報を保存
    currentQR = {
        code: code,
        subject: subject,
        date: date
    };
    
    // QRコードを表示
    document.getElementById('qrDisplay').classList.remove('hidden');
    document.getElementById('qrCode').textContent = code;
    document.getElementById('scannedCount').textContent = '0';
    
    // タイマーを開始
    startTimer(duration);
    
    alert('QRコードが生成されました！');
};

// タイマー開始
function startTimer(minutes) {
    let seconds = minutes * 60;
    
    qrTimer = setInterval(function() {
        seconds--;
        
        let m = Math.floor(seconds / 60);
        let s = seconds % 60;
        
        // ゼロ埋め
        if (m < 10) m = '0' + m;
        if (s < 10) s = '0' + s;
        
        document.getElementById('qrTimer').textContent = m + ':' + s;
        
        if (seconds <= 0) {
            clearInterval(qrTimer);
            alert('QRコードの有効期限が切れました。');
            document.getElementById('qrDisplay').classList.add('hidden');
        }
    }, 1000);
}

// 手動出席：学生リスト表示
function loadStudentsForAttendance() {
    let date = document.getElementById('attDate').value;
    let subject = document.getElementById('attSubject').value;
    
    if (!date || !subject) {
        alert('日付と科目を入力してください。');
        return;
    }
    
    // 学生リストを表示
    let html = '';
    for (let i = 0; i < students.length; i++) {
        html += '<div class="student-check">';
        html += '<span>' + students[i].name + ' (' + students[i].id + ')</span>';
        html += '<input type="checkbox" id="check_' + i + '" checked>';
        html += '</div>';
    }
    
    document.getElementById('studentCheckList').innerHTML = html;
    document.getElementById('studentAttendanceList').classList.remove('hidden');
}

// 出席保存
function saveAttendance() {
    let date = document.getElementById('attDate').value;
    let subject = document.getElementById('attSubject').value;
    
    // 各学生の出席状況をチェックし、APIに保存
    const promises = [];
    for (let i = 0; i < students.length; i++) {
        let checkbox = document.getElementById('check_' + i);
        if (!checkbox) continue;
        let status = checkbox.checked ? 'present' : 'absent';

        const rec = {
            studentId: students[i].id,
            studentName: students[i].name,
            class: students[i].class,
            date: date,
            subject: subject,
            status: status
        };

        promises.push(storage.create('attendance', rec));
    }

    Promise.all(promises)
        .then((results) => {
            for (const r of results) if (!r.ok) throw new Error('一部または全部の保存に失敗しました');
            alert('出席が保存されました！');
            document.getElementById('manualAttendanceForm').reset();
            document.getElementById('studentAttendanceList').classList.add('hidden');
            return loadTeacherPage();
        })
        .then(() => showAttendance())
        .catch((err) => alert(err.message));
}

// 出席記録表示
function showAttendance() {
    let html = '';
    for (let i = 0; i < attendance.length; i++) {
        let record = attendance[i];
        let statusText = record.status === 'present' ? '出席' : '欠席';
        let statusClass = 'status-' + record.status;

        html += '<tr>';
        html += '<td>' + record.studentName + '</td>';
        html += '<td>' + record.studentId + '</td>';
        html += '<td>' + record.class + '</td>';
        html += '<td>' + record.date + '</td>';
        html += '<td>' + record.subject + '</td>';
        html += '<td><span class="' + statusClass + '">' + statusText + '</span></td>';
        html += '</tr>';
    }

    document.getElementById('attendanceRecordsTable').innerHTML = html;
}

// フィルター
function filterAttendance() {
    let filterClass = document.getElementById('filterClass').value;
    let filterDate = document.getElementById('filterDate').value;
    
    let html = '';
    
    for (let i = 0; i < attendance.length; i++) {
        let record = attendance[i];
        
        // フィルター条件に合わない場合はスキップ
        if (filterClass && record.class !== filterClass) continue;
        if (filterDate && record.date !== filterDate) continue;
        
        let statusText = record.status === 'present' ? '出席' : '欠席';
        let statusClass = 'status-' + record.status;
        
        html += '<tr>';
        html += '<td>' + record.studentName + '</td>';
        html += '<td>' + record.studentId + '</td>';
        html += '<td>' + record.class + '</td>';
        html += '<td>' + record.date + '</td>';
        html += '<td>' + record.subject + '</td>';
        html += '<td><span class="' + statusClass + '">' + statusText + '</span></td>';
        html += '</tr>';
    }
    
    document.getElementById('attendanceRecordsTable').innerHTML = html;
}

// ノートアップロード
document.getElementById('teacherNotesForm').onsubmit = function(e) {
    e.preventDefault();
    
    let note = {
        subject: document.getElementById('notesSubject').value,
        title: document.getElementById('notesTitle').value,
        class: document.getElementById('notesClass').value,
        description: document.getElementById('notesDescription').value,
        date: new Date().toISOString().split('T')[0]
    };
    
    myNotes.push(note);
    
    // ノートリスト更新
    let html = '';
    for (let i = 0; i < myNotes.length; i++) {
        html += '<div class="item">';
        html += '<div><strong>' + myNotes[i].title + '</strong> - ' + myNotes[i].subject;
        html += '<br><small>' + myNotes[i].date + '</small></div>';
        html += '</div>';
    }
    document.getElementById('uploadedNotes').innerHTML = html;
    
    alert('ノートがアップロードされました！');
    this.reset();
};

// お知らせ投稿
document.getElementById('announcementForm').onsubmit = function(e) {
    e.preventDefault();
    
    let announcement = {
        title: document.getElementById('annTitle').value,
        message: document.getElementById('annMessage').value,
        target: document.getElementById('annTarget').value,
        date: new Date().toISOString().split('T')[0]
    };
    
    announcements.push(announcement);
    
    // お知らせリスト更新
    let html = '';
    for (let i = 0; i < announcements.length; i++) {
        html += '<div class="item">';
        html += '<div><strong>' + announcements[i].title + '</strong>';
        html += '<p>' + announcements[i].message + '</p>';
        html += '<small>対象: ' + announcements[i].target + ' - ' + announcements[i].date + '</small></div>';
        html += '</div>';
    }
    document.getElementById('announcementsList').innerHTML = html;
    
    alert('お知らせが投稿されました！');
    this.reset();
};

// 書籍モーダル
function openBookModal() {
    document.getElementById('bookModal').classList.remove('hidden');
}

function closeBookModal() {
    document.getElementById('bookModal').classList.add('hidden');
}

// 書籍追加
document.getElementById('bookForm').onsubmit = function(e) {
    e.preventDefault();
    
    let book = {
        title: document.getElementById('bookTitle').value,
        author: document.getElementById('bookAuthor').value,
        subject: document.getElementById('bookSubject').value,
        description: document.getElementById('bookDescription').value
    };

    storage.create('books', book)
        .then(() => loadTeacherPage())
        .then(() => {
            // 書籍リスト更新
            let html = '';
            for (let i = 0; i < books.length; i++) {
                html += '<div class="card">';
                html += '<div class="card-image" style="display:flex; align-items:center; justify-content:center; font-size:4em;">📚</div>';
                html += '<div class="card-content">';
                html += '<h3>' + books[i].title + '</h3>';
                html += '<p><strong>著者:</strong> ' + books[i].author + '</p>';
                html += '<p><strong>科目:</strong> ' + books[i].subject + '</p>';
                html += '<p>' + books[i].description + '</p>';
                html += '</div>';
                html += '</div>';
            }
            document.getElementById('teacherBooksGrid').innerHTML = html;

            closeBookModal();
            alert('書籍が追加されました！');
            this.reset();
        })
        .catch((err) => alert(err.message));
};

// ログアウト
function logout() {
    if (confirm('ログアウトしますか？')) {
        navigateToPage('index.html');
    }
} 