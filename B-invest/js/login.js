const logoIcon = document.getElementById('logoIcon');
if (logoIcon) {
    setTimeout(() => logoIcon.classList.add('loaded'), 100);
    logoIcon.innerHTML = '<img src="assets/logo-main.jpg" alt="B-invest">';
}

let currentRole = 'user';

document.querySelectorAll('.role-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentRole = btn.dataset.role;
        document.getElementById('secretGroup').style.display = currentRole === 'admin' ? 'flex' : 'none';
    });
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const secret = document.getElementById('secretWord').value;
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (currentRole === 'user') {
        const user = users.find(u => (u.username === username || u.email === username) && u.password === password && !u.isAdmin);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            showMessage('Успешный вход!', 'success');
            setTimeout(() => window.location.href = 'dashboard.html', 1000);
        } else showMessage('Неверные данные', 'error');
    } else {
        if (secret !== 'BabaySecret2026') return showMessage('Неверное секретное слово', 'error');
        const admin = users.find(u => (u.username === username || u.email === username) && u.password === password && u.isAdmin);
        if (admin) {
            localStorage.setItem('currentUser', JSON.stringify(admin));
            showMessage('Добро пожалворче, админ!', 'success');
            setTimeout(() => window.location.href = 'admin.html', 1000);
        } else showMessage('Неверные данные', 'error');
    }
});

document.getElementById('openRegister').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('registerModal').style.display = 'flex';
});

document.getElementById('submitReg').addEventListener('click', () => {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPassword').value;
    if (!name || !email || !pass) return showMessage('Заполните все поля', 'error');

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) return showMessage('Email уже есть', 'error');

    if (users.length === 0) {
        users.push({ id: Date.now() - 1000, username: 'babay', email: 'admin@b-invest.ru', password: 'admin123', isAdmin: true });
    }
    users.push({ id: Date.now(), username: name, email, password: pass, isAdmin: false });
    localStorage.setItem('users', JSON.stringify(users));
    showMessage('Регистрация успешна!', 'success');
    document.getElementById('registerModal').style.display = 'none';
});

document.querySelectorAll('.close').forEach(close => {
    close.addEventListener('click', () => {
        document.getElementById('registerModal').style.display = 'none';
        document.getElementById('messageModal').style.display = 'none';
    });
});

function showMessage(msg, type) {
    const modal = document.getElementById('messageModal');
    const msgEl = document.getElementById('modalMessage');
    msgEl.innerHTML = msg;
    msgEl.style.color = type === 'success' ? '#00FF00' : '#FF4444';
    modal.style.display = 'flex';
    setTimeout(() => modal.style.display = 'none', 2000);
}