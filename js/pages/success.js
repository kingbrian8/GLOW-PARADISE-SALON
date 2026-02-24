export default async function Success() {
    const container = document.createElement('div');
    container.className = 'success-page section-container centered fade-in';

    container.innerHTML = `
        <div class="success-content glass">
            <span class="success-icon pulse">✨</span>
            <h1 class="brand-font">Request Sent!</h1>
            <p>Your price request has been securely delivered.</p>
            <p class="sub-text">I have received your details on my owner dashboard and via email. I will review your style and get back to you with an estimate shortly!</p>
            <div class="actions">
                <a href="/" class="cta-button primary" data-link>Back to Home</a>
            </div>
        </div>
    `;

    const styles = `
        .success-page { margin-top: 10rem; }
        .success-content { padding: 6rem 4rem; border-radius: 8px; max-width: 600px; margin: 0 auto; }
        .success-icon { font-size: 5rem; display: block; margin-bottom: 2rem; }
        .success-content h1 { color: var(--primary-gold); font-size: 3.5rem; margin-bottom: 1rem; }
        .sub-text { color: var(--text-muted); margin-top: 1rem; margin-bottom: 3rem; }
        .actions { display: flex; justify-content: center; }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
