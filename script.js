// Elementlarni olish
const days = document.querySelectorAll('.day');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const scheduleBody = document.getElementById('scheduleBody');
const closeBtn = document.getElementById('closeBtn');

// Jadval ma'lumotlari
const schedules = {
  "Понедельник": [
    { time: "09:00 - 10:30", subject: "Криптографические методы" },
    { time: "11:00 - 12:30", subject: "Сетевая безопасность" }
  ],
  "Вторник": [
    { time: "09:00 - 10:30", subject: "Защита облачных данных" },
    { time: "13:00 - 14:30", subject: "Аудит систем ИБ" }
  ],
  "Среда": [
    { time: "10:00 - 11:30", subject: "Этичный хакинг (Lab)" },
    { time: "12:00 - 13:30", subject: "Управление рисками" }
  ],
  "Четверг": [
    { time: "09:00 - 10:30", subject: "Безопасность ОС" },
    { time: "11:00 - 12:30", subject: "Расследование инцидентов" }
  ],
  "Пятница": [
    { time: "10:00 - 11:30", subject: "Стеганография" },
    { time: "14:00 - 15:30", subject: "Правовые основы ИБ" }
  ],
  "Суббота": [
    { time: "11:00 - 13:00", subject: "Практика: Резервное копирование" }
  ]
};

// Kun tugmasiga bosilganda modalni ochish
days.forEach(day => {
  day.addEventListener('click', () => {
    const dayName = day.getAttribute('data-day');
    modalTitle.textContent = "График: " + dayName;

    // Jadvalni tozalash
    scheduleBody.innerHTML = "";

    // Jadvalni to‘ldirish
    if (schedules[dayName]) {
      schedules[dayName].forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `<td>${item.time}</td><td>${item.subject}</td>`;
        scheduleBody.appendChild(row);
      });
    } else {
      const row = document.createElement('tr');
      row.innerHTML = `<td colspan="2">Нет данных на этот день</td>`;
      scheduleBody.appendChild(row);
    }

    // Modalni ko‘rsatish
    modal.classList.remove('hidden');
  });
});

// "X" tugmasiga bosilganda modalni yopish
closeBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
});

// Modal tashqarisiga bosilganda yopish
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});
