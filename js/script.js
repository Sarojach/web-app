

// login button
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // ページリロードを防ぐ
    
    // 入力された値を取得
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    
    // login
    let loginOK = false;
    
    // 管理者チェック
    if (role === 'admin' && username === 'admin' && password === 'admin123') {
        loginOK = true;
    }
    
    // 教師チェック
    if (role === 'teacher' && username === 'teacher' && password === 'teacher123') {
        loginOK = true;
    }
    
    // 学生チェック
    if (role === 'student' && username === 'student' && password === 'student123') {
        loginOK = true;
    }
    
    // login diffrent 
    if (loginOK) {
       
        if (role === 'student') {
            navigateToPage('student.html');
        } else if (role === 'teacher') {
            navigateToPage('teacher.html');
        } else if (role === 'admin') {
            navigateToPage('admin.html');
        }
    } else {
        // false login
        alert('ユーザー名、パスワード、または役割が正しくありません。');
    }
});

// フッターの年を自動更新
document.getElementById("footerYear").textContent = new Date().getFullYear();