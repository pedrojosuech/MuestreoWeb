const data360AD = {
    labels: ['Antivirus', 'Phishing', '2FA', 'Hackeado', 'Formación'],
    datasets: [{
        label: 'Sí',
        data: [11, 9, 8, 4, 8],
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
    }, {
        label: 'No',
        data: [4, 6, 7, 11, 7],
        backgroundColor: 'rgba(255, 99, 132, 0.7)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1
    }]
};

const dataUPTAG = {
    labels: ['Antivirus', 'Phishing', '2FA', 'Hackeado', 'Formación'],
    datasets: [{
        label: 'Sí',
        data: [11, 10, 9, 4, 10],
        backgroundColor: 'rgba(75, 192, 192, 0.7)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1
    }, {
        label: 'No',
        data: [4, 5, 6, 11, 5],
        backgroundColor: 'rgba(255, 159, 64, 0.7)',
        borderColor: 'rgba(255, 159, 64, 1)',
        borderWidth: 1
    }]
};

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
        x: {
            stacked: true,
        },
        y: {
            stacked: true,
            beginAtZero: true,
            title: {
                display: true,
                text: 'Número de Respuestas'
            }
        }
    },
    plugins: {
        legend: {
            position: 'top',
        },
        title: {
            display: true,
            text: 'Resumen de Respuestas'
        }
    }
};

function createBarChart(chartId, chartData, titleText) {
    const ctx = document.createElement('canvas');
    document.getElementById(chartId).appendChild(ctx);

    new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: {
            ...chartOptions,
            plugins: {
                ...chartOptions.plugins,
                title: {
                    ...chartOptions.plugins.title,
                    text: titleText
                }
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    createBarChart('chart1', data360AD, 'Muestreo Accidental (360AD)');
    createBarChart('chart2', dataUPTAG, 'Muestreo Bola de Nieve (UPTAG)');
});