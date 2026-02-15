// Wolf X Pro V2 - Scanner Logic
// Note: Main Chart is handled by TradingView Widget in index.html

const PAIRS = ["XAUUSD", "EURUSD", "GBPUSD", "BTCUSD", "US30"];

// Entry Point
document.addEventListener("DOMContentLoaded", () => {
    console.log("Wolf X Scanner Initialized");
    initScanner();
});

// Fullscreen Logic
function toggleFullScreen() {
    const chartContainer = document.getElementById("tv-chart-container");
    if (!document.fullscreenElement) {
        chartContainer.requestFullscreen().catch(err => {
            alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
        });
    } else {
        document.exitFullscreen();
    }
}

// ---------------------------------------------------------------------------
// Scanner Logic (Simulated for Demo Purpose as requested)
// ---------------------------------------------------------------------------
function initScanner() {
    renderScannerRows();
    // update every 3 seconds instead of 1 second to be less "flickery"
    setInterval(renderScannerRows, 3000);
}

function renderScannerRows() {
    const tbody = document.getElementById("scanner-body");
    if (!tbody) return;
    tbody.innerHTML = "";

    PAIRS.forEach(p => {
        // Random "realistic" status
        const rand = Math.random();
        let status = "WAIT";
        let color = "#666";
        let signal = "---";
        let signalClass = "";

        if (rand > 0.65) {
            status = "BUY";
            color = "var(--wolf-teal)";
            signal = "STRONG";
            signalClass = "sig-buy";
        } else if (rand < 0.35) {
            status = "SELL";
            color = "var(--wolf-blue)";
            signal = "WEAK";
            signalClass = "sig-sell";
        }

        // Random strength between 70% and 99%
        let strength = (70 + Math.random() * 29).toFixed(2);

        let row = `
            <tr>
                <td style="color:white; font-weight:bold; padding-left:10px">${p}</td>
                <td style="color:${color}; font-weight:bold">${status}</td>
                <td style="color:white; font-size:11px">${signal}</td>
                <td style="color:${color}">${status !== 'WAIT' ? strength + '%' : '--'}</td>
                <td style="color:#aaa">M15</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    // Update the main "Signal Box" occasionally
    if (Math.random() > 0.8) {
        updateSignalBox();
    }
}

function updateSignalBox() {
    const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)];
    const type = Math.random() > 0.5 ? "BUY" : "SELL";
    const price = 4325.50 + Math.random() * 10; // Gold-ish prices

    document.getElementById("sig-pair").innerText = pair;
    const typeEl = document.getElementById("sig-type");
    typeEl.innerText = type;
    typeEl.style.color = type === "BUY" ? "var(--wolf-teal)" : "var(--wolf-blue)";

    document.getElementById("sig-entry").innerText = price.toFixed(2);
    document.getElementById("sig-tp1").innerText = (price + (type === "BUY" ? 5 : -5)).toFixed(2);
    document.getElementById("sig-stop").innerText = (price + (type === "BUY" ? -5 : 5)).toFixed(2);
}
