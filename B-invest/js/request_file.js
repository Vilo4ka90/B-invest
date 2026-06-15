const logoIcon = document.getElementById('logoIcon');
if (logoIcon) {
    setTimeout(() => logoIcon.classList.add('loaded'), 100);
    logoIcon.innerHTML = '<img src="assets/logo-courses.jpg" alt="B-invest">';
}

const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) {
    window.location.href = 'login.html';
}

document.getElementById('fileRequestForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fileName = document.getElementById('fileSelect').value;
    if (!fileName) return alert('Выберите файл');

    const requests = JSON.parse(localStorage.getItem('requests') || '[]');
    requests.push({
        id: Date.now(),
        userId: currentUser.id,
        fileName: fileName,
        status: 'pending',
        requestedAt: new Date().toISOString()
    });
    localStorage.setItem('requests', JSON.stringify(requests));
    alert('Заявка отправлена! Ожидайте одобрения.');
    window.location.href = 'dashboard.html';
});