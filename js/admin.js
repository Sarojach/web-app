
// 学生データ
let students = [
    { id: 'S2024001', name: '田中太郎', email: 'tanaka@example.com', class: 'CS101' },
    { id: 'S2024002', name: '佐藤花子', email: 'sato@example.com', class: 'CS101' }
];

// 教師データ
let teachers = [
    { id: 'T2024001', name: '山田教授', email: 'yamada@example.com', subject: '数学' }
];

// ユーザーデータ
let users = [
    { id: 1, username: 'admin', email: 'admin@example.com', role: 'admin' },
    { id: 2, username: 'teacher', email: 'teacher@example.com', role: 'teacher' }
];

// 時間割データ
let timetable = [];

// 書籍データ
let books = [];

// 出席データ
let attendance = [
    { studentId: 'S2024001', studentName: '田中太郎', class: 'CS101', date: '2024-12-10', subject: '数学', status: 'present' },
    { studentId: 'S2024002', studentName: '佐藤花子', class: 'CS101', date: '2024-12-10', subject: '数学', status: 'present' }
];

// ページ読み込み時
window.onload = function() {
    showDashboard();
    showStudents();
    showTeachers();
    showUsers();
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
        
        // レポートタブの場合
        if (tabName === 'reports') {
            showReports();
        }
    };
});

// ダッシュボード表示
function showDashboard() {
    document.getElementById('totalStudents').textContent = students.length;
    document.getElementById('totalTeachers').textContent = teachers.length;
    document.getElementById('totalBooks').textContent = books.length;
    
    // 平均出席率計算
    let present = 0;
    for (let i = 0; i < attendance.length; i++) {
        if (attendance[i].status === 'present') {
            present++;
        }
    }
    let avg = (present / attendance.length * 100).toFixed(1);
    document.getElementById('avgAttendance').textContent = avg + '%';
}

// 学生表示
function showStudents() {
    let html = '';
    
    for (let i = 0; i < students.length; i++) {
        html += '<tr>';
        html += '<td>' + students[i].id + '</td>';
        html += '<td>' + students[i].name + '</td>';
        html += '<td>' + students[i].email + '</td>';
        html += '<td>' + students[i].class + '</td>';
        html += '<td>85%</td>';
        html += '<td>';
        html += '<button class="btn-edit" onclick="editStudent(' + i + ')">編集</button>';
        html += '<button class="btn-delete" onclick="deleteStudent(' + i + ')">削除</button>';
        html += '</td>';
        html += '</tr>';
    }
    
    document.getElementById('studentsTable').innerHTML = html;
}

// 学生モーダル
function openStudentModal() {
    document.getElementById('studentModal').classList.remove('hidden');
}

function closeStudentModal() {
    document.getElementById('studentModal').classList.add('hidden');
}

// 学生編集
function editStudent(index) {
    let student = students[index];
    
    document.getElementById('studentId').value = student.id;
    document.getElementById('studentName').value = student.name;
    document.getElementById('studentEmail').value = student.email;
    document.getElementById('studentClass').value = student.class;
    
    openStudentModal();
}

// 学生削除
function deleteStudent(index) {
    if (confirm('この学生を削除しますか？')) {
        students.splice(index, 1);
        showStudents();
        showDashboard();
    }
}

// 学生保存
document.getElementById('studentForm').onsubmit = function(e) {
    e.preventDefault();
    
    let student = {
        id: document.getElementById('studentId').value,
        name: document.getElementById('studentName').value,
        email: document.getElementById('studentEmail').value,
        class: document.getElementById('studentClass').value
    };
    
    students.push(student);
    showStudents();
    showDashboard();
    closeStudentModal();
    alert('学生が追加されました！');
    this.reset();
};

// 教師表示
function showTeachers() {
    let html = '';
    
    for (let i = 0; i < teachers.length; i++) {
        html += '<tr>';
        html += '<td>' + teachers[i].id + '</td>';
        html += '<td>' + teachers[i].name + '</td>';
        html += '<td>' + teachers[i].email + '</td>';
        html += '<td>' + teachers[i].subject + '</td>';
        html += '<td>';
        html += '<button class="btn-edit" onclick="editTeacher(' + i + ')">編集</button>';
        html += '<button class="btn-delete" onclick="deleteTeacher(' + i + ')">削除</button>';
        html += '</td>';
        html += '</tr>';
    }
    
    document.getElementById('teachersTable').innerHTML = html;
}

// 教師モーダル
function openTeacherModal() {
    document.getElementById('teacherModal').classList.remove('hidden');
}

function closeTeacherModal() {
    document.getElementById('teacherModal').classList.add('hidden');
}

// 教師編集
function editTeacher(index) {
    let teacher = teachers[index];
    
    document.getElementById('teacherId').value = teacher.id;
    document.getElementById('teacherName').value = teacher.name;
    document.getElementById('teacherEmail').value = teacher.email;
    document.getElementById('teacherSubject').value = teacher.subject;
    
    openTeacherModal();
}

// 教師削除
function deleteTeacher(index) {
    if (confirm('この教師を削除しますか？')) {
        teachers.splice(index, 1);
        showTeachers();
        showDashboard();
    }
}

// 教師保存
document.getElementById('teacherForm').onsubmit = function(e) {
    e.preventDefault();
    
    let teacher = {
        id: document.getElementById('teacherId').value,
        name: document.getElementById('teacherName').value,
        email: document.getElementById('teacherEmail').value,
        subject: document.getElementById('teacherSubject').value
    };
    
    teachers.push(teacher);
    showTeachers();
    showDashboard();
    closeTeacherModal();
    alert('教師が追加されました！');
    this.reset();
};

// ユーザー表示
function showUsers() {
    let html = '';
    
    for (let i = 0; i < users.length; i++) {
        html += '<tr>';
        html += '<td>' + users[i].id + '</td>';
        html += '<td>' + users[i].username + '</td>';
        html += '<td>' + users[i].email + '</td>';
        html += '<td>' + users[i].role + '</td>';
        html += '<td>';
        html += '<button class="btn-delete" onclick="deleteUser(' + i + ')">削除</button>';
        html += '</td>';
        html += '</tr>';
    }
    
    document.getElementById('usersTable').innerHTML = html;
}

// ユーザーモーダル
function openUserModal() {
    document.getElementById('userModal').classList.remove('hidden');
}

function closeUserModal() {
    document.getElementById('userModal').classList.add('hidden');
}

// ユーザー削除
function deleteUser(index) {
    if (confirm('このユーザーを削除しますか？')) {
        users.splice(index, 1);
        showUsers();
    }
}

// ユーザー保存
document.getElementById('userForm').onsubmit = function(e) {
    e.preventDefault();
    
    let user = {
        id: users.length + 1,
        username: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        role: document.getElementById('userRole').value
    };
    
    users.push(user);
    showUsers();
    closeUserModal();
    alert('ユーザーが追加されました！');
    this.reset();
};

// 時間割モーダル
function openTimetableModal() {
    document.getElementById('timetableModal').classList.remove('hidden');
}

function closeTimetableModal() {
    document.getElementById('timetableModal').classList.add('hidden');
}

// 時間割保存
document.getElementById('timetableForm').onsubmit = function(e) {
    e.preventDefault();
    
    let tt = {
        class: document.getElementById('ttClass').value,
        day: document.getElementById('ttDay').value,
        time: document.getElementById('ttTime').value,
        subject: document.getElementById('ttSubject').value,
        teacher: document.getElementById('ttTeacher').value,
        room: document.getElementById('ttRoom').value
    };
    
    timetable.push(tt);
    closeTimetableModal();
    alert('時間割が追加されました！');
    this.reset();
};

// 書籍モーダル
function openBookModal() {
    document.getElementById('bookModal').classList.remove('hidden');
}

function closeBookModal() {
    document.getElementById('bookModal').classList.add('hidden');
}

// 書籍保存
document.getElementById('bookForm').onsubmit = function(e) {
    e.preventDefault();
    
    let book = {
        title: document.getElementById('bookTitle').value,
        author: document.getElementById('bookAuthor').value,
        subject: document.getElementById('bookSubject').value,
        isbn: document.getElementById('bookISBN').value,
        description: document.getElementById('bookDescription').value
    };
    
    books.push(book);
    showDashboard();
    closeBookModal();
    alert('書籍が追加されました！');
    this.reset();
};

// 出席フィルター
function adminFilterAttendance() {
    let filterClass = document.getElementById('adminFilterClass').value;
    let filterDate = document.getElementById('adminFilterDate').value;
    
    let html = '';
    
    for (let i = 0; i < attendance.length; i++) {
        let record = attendance[i];
        
        // フィルター
        if (filterClass && record.class !== filterClass) continue;
        if (filterDate && record.date !== filterDate) continue;
        
        let statusText = record.status === 'present' ? '出席' : '欠席';
        let statusClass = 'status-' + record.status;
        
        html += '<tr>';
        html += '<td>' + record.studentId + '</td>';
        html += '<td>' + record.studentName + '</td>';
        html += '<td>' + record.class + '</td>';
        html += '<td>' + record.date + '</td>';
        html += '<td>' + record.subject + '</td>';
        html += '<td><span class="' + statusClass + '">' + statusText + '</span></td>';
        html += '<td><button class="btn-delete">削除</button></td>';
        html += '</tr>';
    }
    
    document.getElementById('adminAttendanceTable').innerHTML = html;
}

// CSV出力
function exportAttendance() {
    alert('CSV形式でエクスポートしています.');
}

// レポート表示
function showReports() {
    // クラス別出席率
    let html = '';
    html += '<div class="ranking-item"><span>CS101</span><strong>90%</strong></div>';
    html += '<div class="ranking-item"><span>CS102</span><strong>85%</strong></div>';
    document.getElementById('classAttendanceChart').innerHTML = html;
    
    // 学生ランキング
    html = '';
    for (let i = 0; i < students.length; i++) {
        html += '<div class="ranking-item"><span>' + students[i].name + '</span><strong>90%</strong></div>';
    }
    document.getElementById('studentRankingList').innerHTML = html;
    
    // システム統計
    html = '';
    html += '<div class="stats-item"><span>総ユーザー数</span><strong>' + users.length + '</strong></div>';
    html += '<div class="stats-item"><span>総出席記録</span><strong>' + attendance.length + '</strong></div>';
    html += '<div class="stats-item"><span>時間割エントリ</span><strong>' + timetable.length + '</strong></div>';
    html += '<div class="stats-item"><span>図書館書籍</span><strong>' + books.length + '</strong></div>';
    document.getElementById('systemStats').innerHTML = html;
}

// ログアウト
function logout() {
    if (confirm('ログアウトしますか？')) {
        navigateToPage('index.html');
    }
} 