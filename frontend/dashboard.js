/**
 * LYNX MUSIC - Real-time Analysis Engine
 */

const state = {
    totalExpenditure: 0,
    totalRevenue: 0,
    trackCount: 0,
    genreData: {},
    history: []
};

let analysisChart;

function initAnalysis() {
    const ctx = document.getElementById('analysisChart').getContext('2d');
    
    // Using a "Combined" Chart for Expenditure vs Revenue
    analysisChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Start'],
            datasets: [
                {
                    label: 'Expenditure (ETH)',
                    data: [0],
                    borderColor: '#d946ef', // Magenta
                    backgroundColor: 'rgba(217, 70, 239, 0.1)',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Revenue (ETH)',
                    data: [0],
                    borderColor: '#00c3ff', // Cyan
                    backgroundColor: 'rgba(0, 195, 255, 0.1)',
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: '#1f1f23' }, ticks: { color: '#71717a' } },
                x: { grid: { display: false }, ticks: { color: '#71717a' } }
            },
            plugins: {
                legend: { labels: { color: '#fff', font: { family: 'Inter' } } }
            }
        }
    });
}

// Function to "Buy/Mint" a song via iTunes API
async function triggerMint() {
    const artist = prompt("Search Artist to Mint Track:", "The Weeknd");
    if (!artist) return;

    try {
        const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&entity=song&limit=1`);
        const data = await response.json();

        if (data.results.length > 0) {
            const track = data.results[0];
            const cost = parseFloat((Math.random() * 0.1).toFixed(4));
            // Simulate that every track generates a bit of revenue back
            const revenue = parseFloat((cost * 1.2).toFixed(4)); 

            updateDashboard(track, cost, revenue);
        }
    } catch (e) { console.error("API Fetch Failed", e); }
}

function updateDashboard(track, cost, revenue) {
    // 1. Update State
    state.trackCount++;
    state.totalExpenditure += cost;
    state.totalRevenue += revenue;
    
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 2. Update Graph
    analysisChart.data.labels.push(timestamp);
    analysisChart.data.datasets[0].data.push(state.totalExpenditure);
    analysisChart.data.datasets[1].data.push(state.totalRevenue);
    
    // Keep only last 10 points for "Live" feel
    if(analysisChart.data.labels.length > 10) {
        analysisChart.data.labels.shift();
        analysisChart.data.datasets[0].data.shift();
        analysisChart.data.datasets[1].data.shift();
    }
    analysisChart.update();

    // 3. Update Text Counters
    document.getElementById('display-expenditure').innerText = `${state.totalExpenditure.toFixed(3)} ETH`;
    document.getElementById('display-revenue').innerText = `${state.totalRevenue.toFixed(3)} ETH`;
    document.getElementById('display-count').innerText = state.trackCount;

    // 4. Update Table
    const table = document.getElementById('history-table');
    const row = `
        <tr class="border-b border-zinc-800 animate-in fade-in duration-500">
            <td class="py-3 flex items-center gap-2">
                <img src="${track.artworkUrl30}" class="rounded-full w-6 h-6">
                ${track.trackName}
            </td>
            <td class="text-magenta-400">-${cost} ETH</td>
            <td class="text-cyan-400">+${revenue} ETH</td>
            <td class="text-zinc-500">${timestamp}</td>
        </tr>
    `;
    table.insertAdjacentHTML('afterbegin', row);
}

window.onload = initAnalysis;