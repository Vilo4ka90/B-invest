const logoIcon = document.getElementById('logoIcon');
if (logoIcon) {
    setTimeout(() => logoIcon.classList.add('loaded'), 100);
    logoIcon.innerHTML = '<img src="assets/logo-main.jpg" alt="B-invest Admin">';
}

const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser || !currentUser.isAdmin) {
    window.location.href = 'login.html';
}

let requests = JSON.parse(localStorage.getItem('requests') || '[]');
const users = JSON.parse(localStorage.getItem('users') || '[]');

function updateStats() {
    document.getElementById('totalRequests').innerText = requests.length;
    document.getElementById('pendingRequests').innerText = requests.filter(r => r.status === 'pending').length;
}

function renderRequests() {
    const tbody = document.getElementById('requestsTableBody');
    if (requests.length === 0) {
        tbody.innerHTML = '<table><td colspan="5" style="text-align:center;">Нет заявок</td></tr>';
        return;
    }

    tbody.innerHTML = requests.map(req => {
        const user = users.find(u => u.id === req.userId);
        return `
            <tr>
                <td>${user ? user.username : 'Unknown'}</td>
                <td>${req.fileName}</td>
                <td>${new Date(req.requestedAt).toLocaleDateString()}</td>
                <td>${req.status === 'pending' ? '⏳ Ожидает' : req.status === 'approved' ? '✅ Одобрено' : '❌ Отказано'}</td>
                <td>
                    ${req.status === 'pending' ? `
                        <button class="approve-btn" data-id="${req.id}">Одобрить</button>
                        <button class="deny-btn" data-id="${req.id}">Отказать</button>
                    ` : '-'}
                </td>
            </tr>
        `;
    }).join('');

    document.querySelectorAll('.approve-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const req = requests.find(r => r.id === id);
            if (req) {
                req.status = 'approved';
                localStorage.setItem('requests', JSON.stringify(requests));
                renderRequests();
                updateStats();
                alert('Заявка одобрена');
            }
        });
    });

    document.querySelectorAll('.deny-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const req = requests.find(r => r.id === id);
            if (req) {
                req.status = 'denied';
                localStorage.setItem('requests', JSON.stringify(requests));
                renderRequests();
                updateStats();
                alert('Заявка отклонена');
            }
        });
    });
}

updateStats();
renderRequests();

document.getElementById('adminLogout').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
});