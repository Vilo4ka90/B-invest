const logoIcon = document.getElementById('logoIcon');
if (logoIcon) {
    setTimeout(() => logoIcon.classList.add('loaded'), 100);
    logoIcon.innerHTML = '<img src="assets/logo-courses.jpg" alt="B-invest Courses">';
}

const courses = [
    { id: 1, title: "Введение в трейдинг", desc: "Базовые понятия, терминология.", difficulty: "новичок", icon: "fa-chart-line" },
    { id: 2, title: "Свечной анализ", desc: "Чтение японских свечей.", difficulty: "новичок", icon: "fa-candlestick-chart" },
    { id: 3, title: "Стратегия Бабая", desc: "Авторская стратегия.", difficulty: "средний", icon: "fa-crown" },
    { id: 4, title: "Управление капиталом", desc: "Риск-менеджмент.", difficulty: "средний", icon: "fa-coins" },
    { id: 5, title: "Алготрейдинг", desc: "Создание ботов.", difficulty: "профи", icon: "fa-robot" },
    { id: 6, title: "Психология трейдера", desc: "Контроль эмоций.", difficulty: "средний", icon: "fa-brain" }
];

function renderCourses(filter = 'all') {
    const grid = document.getElementById('coursesGrid');
    const filtered = filter === 'all' ? courses : courses.filter(c => c.difficulty === filter);
    grid.innerHTML = filtered.map(c => `
        <div class="course-card">
            <div class="course-icon"><i class="fas ${c.icon}"></i></div>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
            <span class="course-difficulty">${c.difficulty}</span>
            <div><a href="login.html" class="btn-course">Запросить доступ</a></div>
        </div>
    `).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCourses(btn.dataset.filter);
    });
});

renderCourses();