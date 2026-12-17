// --- ML Model Parameters ---
// These linear regression weights were exported from the Python ML pipeline
const ML_MODEL = {
    imputation_medians: {
        Area: 1473.0,
        Bedrooms: 3.0,
        Bathrooms: 2.0
    },
    scaler_mean: [1527.401, 2.890, 1.767],
    scaler_scale: [524.208, 0.804, 0.630],
    encoder_categories: ["Downtown", "Rural", "Suburban", "Urban"],
    intercept: 156998.434,
    coefficients: [
        54194.620,    // Area
        -21432.443,   // Bedrooms (Negative because packing more beds in the same area means smaller rooms in Ames data!)
        12326.150,    // Bathrooms
        -56485.313,   // Downtown
        34792.994,    // Rural
        31037.990,    // Suburban
        -9345.671     // Urban
    ]
};

// --- Prediction Logic ---
function predictPrice(location, area, bedrooms, bathrooms) {
    // 1. Convert/Impute Form Values
    area = area ? parseFloat(area) : ML_MODEL.imputation_medians.Area;
    bedrooms = bedrooms ? parseFloat(bedrooms) : ML_MODEL.imputation_medians.Bedrooms;
    bathrooms = bathrooms ? parseFloat(bathrooms) : ML_MODEL.imputation_medians.Bathrooms;

    // 2. Scale numeric features: (x - mean) / scale
    const scaled_area = (area - ML_MODEL.scaler_mean[0]) / ML_MODEL.scaler_scale[0];
    const scaled_beds = (bedrooms - ML_MODEL.scaler_mean[1]) / ML_MODEL.scaler_scale[1];
    const scaled_baths = (bathrooms - ML_MODEL.scaler_mean[2]) / ML_MODEL.scaler_scale[2];

    // 3. OneHot Encode the location feature
    let loc_encoded = [0, 0, 0, 0];
    const locIndex = ML_MODEL.encoder_categories.indexOf(location);
    if(locIndex !== -1) loc_encoded[locIndex] = 1.0;

    // 4. Dot Product Implementation (Linear Regression: y = w*x + b)
    let price = ML_MODEL.intercept;
    price += scaled_area * ML_MODEL.coefficients[0];
    price += scaled_beds * ML_MODEL.coefficients[1];
    price += scaled_baths * ML_MODEL.coefficients[2];
    
    price += loc_encoded[0] * ML_MODEL.coefficients[3];
    price += loc_encoded[1] * ML_MODEL.coefficients[4];
    price += loc_encoded[2] * ML_MODEL.coefficients[5];
    price += loc_encoded[3] * ML_MODEL.coefficients[6];

    // Minimum sensible house price threshold
    return Math.max(50000, price);
}

// --- DOM Interaction & UI Logic ---
document.addEventListener('DOMContentLoaded', () => {
    
    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        
        if (newTheme === 'dark') {
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
        } else {
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
        }
        
        updateChartThemes();
    });

    // Handle Form Submission
    const form = document.getElementById('prediction-form');
    const predictBtn = document.getElementById('predict-btn');
    const resultContainer = document.getElementById('result-container');
    const priceDisplay = document.getElementById('predicted-price');
    const errorAlert = document.getElementById('error-alert');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Hide previous alerts
        errorAlert.classList.add('hidden');
        resultContainer.classList.add('hidden');
        
        const loc = document.getElementById('location').value;
        const area = document.getElementById('area').value;
        const beds = document.getElementById('bedrooms').value;
        const baths = document.getElementById('bathrooms').value;

        if (!loc || !area || !beds || !baths) {
            errorAlert.classList.remove('hidden');
            return;
        }

        // Trigger Loading Animation
        predictBtn.classList.add('loading');
        
        // Simulate network delay to make the AI feel complex and thoughtful
        setTimeout(() => {
            const prediction = predictPrice(loc, area, beds, baths);
            
            // Format price neatly
            const formattedPrice = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0
            }).format(prediction);
            
            priceDisplay.textContent = formattedPrice;
            
            predictBtn.classList.remove('loading');
            resultContainer.classList.remove('hidden');
            
            // Add a little pop effect
            priceDisplay.style.transform = 'scale(1.1)';
            setTimeout(() => priceDisplay.style.transform = 'scale(1)', 200);

        }, 800);
    });

    // --- Chart.js Data Visualization ---
    initCharts();
});

let coefficientChartInstance = null;
let salePriceChartInstance = null;

function chartColors() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return { text: dark ? '#94a3b8' : '#475569', grid: dark ? '#334155' : '#e2e8f0' };
}

function initCharts() {
    const priceNote = document.getElementById('sale-price-note');
    if (typeof Chart === 'undefined') {
        priceNote.textContent = 'Charts unavailable.';
        return;
    }
    const { text } = chartColors();
    Chart.defaults.color = text;
    Chart.defaults.font.family = "'Inter', sans-serif";

    const labels = ['Area', 'Bedrooms', 'Bathrooms', ...ML_MODEL.encoder_categories];
    const magnitudes = ML_MODEL.coefficients.map(Math.abs);
    const largest = Math.max(...magnitudes);
    coefficientChartInstance = new Chart(document.getElementById('coefficientChart'), {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Absolute coefficient / largest',
                data: magnitudes.map(value => largest ? value / largest : 0),
                backgroundColor: 'rgba(147, 51, 234, 0.7)',
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { x: { min: 0, max: 1 }, y: { grid: { display: false } } }
        }
    });
    updateChartThemes();
    showSalePriceChart(priceNote);
}

async function showSalePriceChart(note) {
    try {
        const response = await fetch('ames-sale-prices.json');
        if (!response.ok) throw new Error('Sale prices failed to load');
        const prices = await response.json();
        if (!Array.isArray(prices) || !prices.length || prices.some(p => !Number.isFinite(p) || p <= 0)) {
            throw new Error('No usable sale prices');
        }
        const binWidth = 50000;
        const lowest = Math.floor(Math.min(...prices) / binWidth) * binWidth;
        const highest = Math.floor(Math.max(...prices) / binWidth) * binWidth;
        const counts = Array((highest - lowest) / binWidth + 1).fill(0);
        prices.forEach(p => counts[Math.floor((p - lowest) / binWidth)]++);
        const labels = counts.map((_, i) => `$${(lowest + i * binWidth) / 1000}k`);
        const panel = document.getElementById('sale-price-panel');
        panel.hidden = false;
        salePriceChartInstance = new Chart(document.getElementById('salePriceChart'), {
            type: 'bar',
            data: {
                labels,
                datasets: [{ label: 'Recorded sales', data: counts, backgroundColor: 'rgba(59, 130, 246, 0.65)' }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
            }
        });
        note.textContent = `All ${prices.length.toLocaleString('en-US')} sales in the repository's Ames Housing dataset, including training and holdout rows. Each label is the start of a $50,000 band.`;
        updateChartThemes();
    } catch {
        document.getElementById('sale-price-panel').hidden = true;
        note.textContent = 'Historical sale prices unavailable.';
    }
}

function updateChartThemes() {
    const { text, grid } = chartColors();
    [coefficientChartInstance, salePriceChartInstance].filter(Boolean).forEach(chart => {
        Object.values(chart.options.scales).forEach(axis => {
            axis.grid.color = grid;
            axis.ticks.color = text;
        });
        chart.update();
    });
}
