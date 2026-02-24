export default async function Confirm() {
    const container = document.createElement('div');
    container.className = 'confirm-page section-container fade-in';

    container.innerHTML = `
        <div class="confirm-container glass">
            <header class="confirm-header">
                <h1 class="brand-font">Your Price Estimate</h1>
                <p>Detailed breakdown of your requested service.</p>
            </header>

            <div class="estimate-details">
                <div class="detail-row"><span>Service:</span> <span class="val">Dreadlocks Retwist & Style</span></div>
                <div class="detail-row"><span>Confirmed Date:</span> <span class="val">2026-03-15</span></div>
                <div class="detail-row"><span>Confirmed Time:</span> <span class="val">10:00 AM</span></div>
                <div class="divider"></div>
                <div class="detail-row total"><span>Final Price:</span> <span class="val highlight">R650.00</span></div>
                <div class="detail-row"><span>Deposit Required:</span> <span class="val">R200.00</span></div>
            </div>

            <div class="payment-options">
                <h3>Payment Options</h3>
                <div class="options-grid">
                    <button class="cta-button primary">Pay Deposit Online</button>
                    <button class="cta-button outline">Pay in Cash at Salon</button>
                </div>
            </div>

            <p class="confirmation-info">Once payment is completed or confirmed, your appointment will be secured.</p>
        </div>
    `;

    const styles = `
        .confirm-page { margin-top: 8rem; max-width: 700px; }
        .confirm-container { padding: 4rem; border-radius: 8px; border: 1px solid var(--primary-gold); }
        .confirm-header { text-align: center; margin-bottom: 3rem; }
        .confirm-header h1 { color: var(--primary-gold); font-size: 2.5rem; margin-bottom: 0.5rem; }
        
        .estimate-details { margin-bottom: 4rem; }
        .detail-row { display: flex; justify-content: space-between; padding: 1.2rem 0; font-size: 1.1rem; }
        .val { font-weight: 600; color: var(--text-main); }
        .divider { height: 1px; background: var(--glass-border); margin: 1rem 0; }
        .total { font-size: 1.5rem; }
        .highlight { color: var(--primary-gold); font-weight: 800; }
        
        .payment-options { margin-bottom: 3rem; }
        .payment-options h3 { color: var(--primary-gold-light); margin-bottom: 2rem; text-align: center; }
        .options-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        
        .confirmation-info { text-align: center; color: var(--text-muted); font-size: 0.9rem; }

        @media (max-width: 600px) {
            .options-grid { grid-template-columns: 1fr; }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
