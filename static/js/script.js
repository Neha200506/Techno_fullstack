document.addEventListener('DOMContentLoaded', function () {
  const toastElement = document.getElementById('dashboardToast');
  const toast = toastElement ? new bootstrap.Toast(toastElement) : null;
  const printButton = document.getElementById('printDashboardBtn');
  const refreshButton = document.getElementById('refreshDashboardBtn');
  const adminForm = document.getElementById('adminNoteForm');
  const counters = document.querySelectorAll('.counter');

  function animateCounters() {
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      const duration = 1600;
      let start = 0;
      const stepTime = Math.max(Math.floor(duration / target), 20);

      const timer = setInterval(() => {
        start += Math.ceil(target / (duration / stepTime));
        if (start >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = start;
        }
      }, stepTime);
    });
  }

  function showToast(message) {
    if (!toastElement) return;
    toastElement.querySelector('.toast-body').textContent = message;
    toast.show();
  }

  function initCharts() {
    const barCtx = document.getElementById('symptomBarChart');
    const pieCtx = document.getElementById('usagePieChart');

    if (barCtx) {
      new Chart(barCtx, {
        type: 'bar',
        data: {
          labels: ['Fever', 'Headache', 'Cough', 'Cold', 'Body Pain'],
          datasets: [{
            label: 'Requests',
            data: [92, 76, 58, 48, 65],
            backgroundColor: ['#0D6EFD', '#38B6FF', '#00C2FF', '#6FCF97', '#4D96FF'],
            borderRadius: 12,
            maxBarThickness: 40,
          }],
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: { mode: 'index', intersect: false },
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#5B6C82' } },
            y: { grid: { color: 'rgba(13,110,253,0.1)' }, ticks: { color: '#5B6C82', beginAtZero: true } },
          },
        },
      });
    }

    if (pieCtx) {
      new Chart(pieCtx, {
        type: 'pie',
        data: {
          labels: ['Patient Usage', 'Doctor Usage', 'Nurse Usage'],
          datasets: [{
            data: [54, 30, 16],
            backgroundColor: ['#0D6EFD', '#00C2FF', '#A8D5FF'],
            hoverOffset: 12,
          }],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#5B6C82', usePointStyle: true, pointStyle: 'circle' },
            },
          },
        },
      });
    }
  }

  if (printButton) {
    printButton.addEventListener('click', function () {
      window.print();
    });
  }

  if (refreshButton) {
    refreshButton.addEventListener('click', function () {
      showToast('Dashboard refreshed with the latest sample data.');
    });
  }

  if (adminForm) {
    adminForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const noteField = document.getElementById('adminNote');
      if (!noteField.value.trim()) {
        noteField.classList.add('is-invalid');
        noteField.classList.remove('is-valid');
        return;
      }
      noteField.classList.remove('is-invalid');
      noteField.classList.add('is-valid');
      showToast('Admin note sent successfully.');
      noteField.value = '';
    });
  }

  animateCounters();
  initCharts();
});
