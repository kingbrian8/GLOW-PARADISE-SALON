export default async function Policy() {
    const container = document.createElement('div');
    container.className = 'policy-page section-container fade-in';

    container.innerHTML = `
        <header class="page-header centered">
            <h1 class="brand-font">Salon Policy</h1>
            <p>Please review our guidelines to ensure a smooth experience for everyone.</p>
        </header>

        <div class="policy-grid">
            <div class="policy-item glass">
                <h3>Late Arrivals</h3>
                <p>Clients arriving more than 15 minutes late may need to reschedule. We value your time and the time of our other clients.</p>
            </div>
            <div class="policy-item glass">
                <h3>Cancellations</h3>
                <p>Please provide at least 24 hours notice for any cancellations or rescheduling requests.</p>
            </div>
            <div class="policy-item glass">
                <h3>No-Shows</h3>
                <p>Missed appointments without notice may require a deposit for future bookings.</p>
            </div>
            <div class="policy-item glass">
                <h3>Deposits</h3>
                <p>Certain services may require a deposit to secure your booking. This will be communicated during the price estimate phase.</p>
            </div>
        </div>
    `;

    const styles = `
        .policy-page { margin-top: 6rem; }
        .policy-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 2rem; max-width: 1000px; margin: 0 auto; }
        .policy-item { padding: 3rem; }
        .policy-item h3 { color: var(--primary-gold); margin-bottom: 1.5rem; font-size: 1.5rem; }
        .policy-item p { color: var(--text-main); line-height: 1.7; font-size: 1.1rem; }

        @media (max-width: 768px) {
            .policy-grid { grid-template-columns: 1fr; }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
