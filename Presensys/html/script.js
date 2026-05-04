const ctx = document.getElementById('grafico');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Aula 1', 'Aula 2', 'Aula 3', 'Aula 4', 'Aula 5'],
    datasets: [{
      data: [85, 92, 78, 88, 95],
      borderColor: '#1e3a5f',
      borderWidth: 2,
      pointRadius: 4,
      pointBackgroundColor: '#1e3a5f',
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: { display: false },

      tooltip: {
        backgroundColor: '#fff',
        borderColor: '#d1d5db',
        borderWidth: 1,
        titleColor: '#111',
        bodyColor: '#111',
        displayColors: false,

        callbacks: {
          title: (ctx) => ctx[0].label,
          label: (ctx) => 'Frequência : ' + ctx.raw + '%'
        }
      }
    },

    scales: {
      x: {
        grid: {
          color: '#e5e7eb',
          borderDash: [5, 5]
        }
      },
      y: {
        min: 0,
        max: 100,
        ticks: { stepSize: 25 },
        grid: {
          color: '#e5e7eb',
          borderDash: [5, 5]
        }
      }
    }
  }
});
