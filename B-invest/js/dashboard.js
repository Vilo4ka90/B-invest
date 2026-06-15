const logoIcon = document.getElementById('logoIcon');
if (logoIcon) {
    setTimeout(() => logoIcon.classList.add('loaded'), 100);
    logoIcon.innerHTML = '<img src="assets/logo-courses.jpg" alt="B-invest">';
}

const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) {
    window.location.href = 'login.html';
}

document.getElementById('userName').innerText = currentUser.username;

const requests = JSON.parse(localStorage.getItem('requests') || '[]');
const myRequests = requests.filter(r => r.userId === currentUser.id);
const container = document.getElementById('requestsList');

if (myRequests.length === 0) {
    container.innerHTML = '<p style="text-align:center; color:#888;">У вас пока нет заявок</p>';
} else {
    container.innerHTML = myRequests.map(r => `
        <div class="request-item ${r.status}">
            <div>
                <strong>${r.fileName}</strong>
                <div style="font-size:12px; color:#888;">${new Date(r.requestedAt).toLocaleDateString()}</div>
            </div>
            <div class="status-${r.status}">
                ${r.status === 'pending' ? '⏳ Ожидает' : r.status === 'approved' ? '✅ Одобрено' : '❌ Отказано'}
            </div>
        </div>
    `).join('');
}

document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
});