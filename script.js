/* DATI DEI REPORT (JSON)
   Ogni anno contiene:
   - titolo
   - metadati
   - sommario
   - link PDF
   - KPI per CO₂, rinnovabili e packaging */
const REPORT_DATA = {
	"2024": {
		title: "Ferrero Sustainability Report 2024 (16°)",
		meta: "Pubblicato Luglio 2025 · Focus su Clima e Packaging",
		summary: "Nel 2024 abbiamo ridotto le emissioni Scope 1 & 2 del 21.7% e aumentato l'utilizzo di energia rinnovabile al 90%. Notevoli progressi nella riduzione della plastica vergine, con oltre il 92% degli imballaggi progettato per essere riciclabile o riutilizzabile.",
		link: "asset/Ferrero_2024.pdf",
		stats: { co2: 21.7, renew: 90.0, packaging: 92.1 } // Valori ispirati a dati reali Ferrero
	},
	"2023": {
		title: "Ferrero Sustainability Report 2023 (15°)",
		meta: "Pubblicato Maggio 2024 · Focus su Tracciabilità Materie Prime",
		summary: "Raggiunto il 90% di tracciabilità delle nocciole e il 93% per il cacao. I consumi idrici degli stabilimenti sono stati ridotti del 20% rispetto all'anno di riferimento 2017/18.",
		link: "asset/Ferrero_2023.pdf",
		stats: { co2: 20.0, renew: 85.0, packaging: 90.7 }
	},
	"2022": {
		title: "Ferrero Sustainability Report 2022 (14°)",
		meta: "Pubblicato Giugno 2023 · Focus su Cacao e Diritti Umani",
		summary: "Abbiamo intensificato i programmi di due diligence lungo la catena di approvvigionamento per garantire i diritti umani e migliorare le condizioni di vita nelle comunità agricole, aumentando la tracciabilità del cacao all'88%.",
		link: "asset/Ferrero_2022.pdf",
		stats: { co2: 17.5, renew: 80.0, packaging: 88.5 }
	},
};

/* Elementi del DOM */
const timelineContainer = document.querySelector('.timeline');
const reportTitle = document.getElementById('report-title');
const reportMeta = document.querySelector('.report-meta');
const reportSummary = document.querySelector('.report-summary');
const statCo2 = document.getElementById('stat-co2');
const statRenew = document.getElementById('stat-renew');
const statPackaging = document.getElementById('stat-packaging');
const downloadLink = document.getElementById('download-link');
const downloadHeroBtn = document.getElementById('download-hero-btn');
const miniChart = document.getElementById('miniChart');

/* Funzione che aggiorna la UI quando si cambia anno */
function updateReport(year) {
	const data = REPORT_DATA[year];
	if (!data) return;

	/* Testi del Report */
	reportTitle.textContent = data.title;
	reportMeta.textContent = data.meta;
	reportSummary.textContent = data.summary;

	/* Aggiorna KPIs */
	statCo2.textContent = `${data.stats.co2.toFixed(1)}%`;
	statRenew.textContent = `${data.stats.renew.toFixed(1)}%`;
	statPackaging.textContent = `${data.stats.packaging.toFixed(1)}%`;

	/* Aggiorna link ai PDF */
	downloadLink.href = data.link;
	downloadLink.setAttribute('download', data.title.replace(/[^a-zA-Z0-9]/g, '_') + '.pdf');
  
	/* Aggiorna il grafico */
	updateChart(data.stats.co2, data.stats.renew);

	/* Aggiorna l'attributo per l'accessibilità */
	const chartContainer = document.querySelector('.chart');
	if (chartContainer) {
		chartContainer.setAttribute(
			'aria-label',
			`Grafico a barre per l'anno ${year}: Riduzione Emissioni CO₂ del ${data.stats.co2.toFixed(1)}%, Energia Rinnovabile del ${data.stats.renew.toFixed(1)}%.`
		);
	}
}

/* Funzione per il grafico SVG */
function updateChart(co2Value, renewValue) {
	const chartWidth = 400;
	const chartHeight = 160; 
	const barHeight = 35; 
	const padding = 10;
	const maxBarLength = chartWidth - 100;
	const co2BarLength = (co2Value / 100) * maxBarLength;
	const renewBarLength = (renewValue / 100) * maxBarLength;

	/* Disegno dinamico del grafico SVG */
	miniChart.innerHTML = `
		<!-- Linea verticale 100% -->
		<line x1="${padding + maxBarLength}" y1="10" x2="${padding + maxBarLength}" y2="${chartHeight - 10}" stroke="#ddd" stroke-dasharray="4 2" />
		
		<!-- Etichetta -->
		<text x="${padding + maxBarLength}" y="15" text-anchor="end" class="bar-label">100%</text> <text x="${padding}" y="${25}" text-anchor="start" class="bar-label" fill="var(--ferrero-red)">Riduzione Emissioni CO₂</text>
		
		<!-- Barra CO2 -->
		<rect x="${padding}" y="40" width="${maxBarLength}" height="${barHeight}" class="bar-bg" rx="5" />
		<rect x="${padding}" y="40" width="${co2BarLength}" height="${barHeight}" class="bar-fill-co2" rx="5" />
		<text x="${padding + 5}" y="${40 + barHeight / 2 + 5}" class="bar-value">CO₂ ${co2Value.toFixed(1)}%</text>
		
		<!-- Barra Energia Rinnovabile -->
		<text x="${padding}" y="${100}" text-anchor="start" class="bar-label" fill="var(--ferrero-green)">Energia Rinnovabile</text>
		<rect x="${padding}" y="115" width="${maxBarLength}" height="${barHeight}" class="bar-bg" rx="5" />
		<rect x="${padding}" y="115" width="${renewBarLength}" height="${barHeight}" class="bar-fill-renew" rx="5" />
		<text x="${padding + 5}" y="${115 + barHeight / 2 + 5}" class="bar-value">Rinnovabile ${renewValue.toFixed(1)}%</text>
	`;
}

/* Genera i pulsanti della timeline */
Object.keys(REPORT_DATA).reverse().forEach(year => {
	const button = document.createElement('button');
	button.classList.add('year');
	button.dataset.year = year;
	button.textContent = year;
	button.setAttribute('role', 'tab');
	button.setAttribute('aria-selected', 'false');
	button.addEventListener('click', (e) => {
		document.querySelectorAll('.year').forEach(btn => {
			btn.classList.remove('active');
			btn.setAttribute('aria-selected', 'false');
		});
		e.currentTarget.classList.add('active');
		e.currentTarget.setAttribute('aria-selected', 'true');
		updateReport(year);
	});
	timelineContainer.appendChild(button);
});

/* Report più recento all'avvio */
const yearButtons = document.querySelectorAll('.year');
if (yearButtons.length > 0) {
	const firstYear = yearButtons[0].dataset.year;
	yearButtons[0].classList.add('active');
	yearButtons[0].setAttribute('aria-selected', 'true');
	updateReport(firstYear);
}

/* Gestione del download dal pulsante hero */
if (downloadHeroBtn) {
	downloadHeroBtn.addEventListener('click', () => {
		const selected = document.querySelector('.year.active');
		const year = (selected && selected.dataset.year) || Object.keys(REPORT_DATA)[0];
		const data = REPORT_DATA[year];
		const a = document.createElement('a');
		a.href = data.link;
		a.download = data.title.replace(/[^a-zA-Z0-9]/g, '_') + '.pdf';
		document.body.appendChild(a);
		a.click();
		a.remove();
	});
}