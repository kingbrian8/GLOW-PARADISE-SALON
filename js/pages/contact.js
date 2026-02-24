export default async function Contact() {
    const container = document.createElement('div');
    container.className = 'contact-page section-container fade-in';

    container.innerHTML = `
        <header class="page-header centered">
            <h1 class="brand-font">Get In Touch</h1>
            <p>Ready to book your transformation? Reach out via any of these channels.</p>
        </header>

        <div class="contact-grid">
            <div class="contact-methods">
                <div class="method glass">
                    <span class="icon">📞</span>
                    <div>
                        <h3>Phone</h3>
                        <p>[Insert Number]</p>
                    </div>
                </div>
                <div class="method glass">
                    <span class="icon">💬</span>
                    <div>
                        <h3>WhatsApp</h3>
                        <a href="#" class="wa-link">Send a message</a>
                    </div>
                </div>
                <div class="method glass">
                    <span class="icon">✉️</span>
                    <div>
                        <h3>Email</h3>
                        <p>[Insert Email]</p>
                    </div>
                </div>
                <div class="method glass">
                    <span class="icon">📍</span>
                    <div>
                        <h3>Location</h3>
                        <p>[Insert Area, City]</p>
                    </div>
                </div>
            </div>

            <div class="business-hours glass">
                <h2 class="brand-font">Business Hours</h2>
                <ul class="hours-list">
                    <li><span>Monday – Friday</span> <span>9:00 – 17:00</span></li>
                    <li><span>Saturday</span> <span>8:00 – 15:00</span></li>
                    <li><span>Sunday</span> <span class="closed">Closed</span></li>
                </ul>
            </div>
        </div>
    `;

    const styles = `
        .contact-page { margin-top: 6rem; }
        .contact-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 4rem; }
        
        .contact-methods { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .method { padding: 2rem; display: flex; gap: 1.5rem; align-items: flex-start; }
        .method h3 { font-size: 1.1rem; color: var(--primary-gold); margin-bottom: 0.5rem; }
        .method .icon { font-size: 1.8rem; }
        .wa-link { color: #25D366; font-weight: 600; text-decoration: underline; }

        .business-hours { padding: 3rem; }
        .business-hours h2 { color: var(--primary-gold); margin-bottom: 2rem; }
        .hours-list { list-style: none; }
        .hours-list li { display: flex; justify-content: space-between; padding: 1rem 0; border-bottom: 1px solid var(--glass-border); }
        .closed { color: #ff4d4d; font-weight: 600; }

        @media (max-width: 992px) {
            .contact-grid { grid-template-columns: 1fr; }
            .contact-methods { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 600px) {
            .contact-methods { grid-template-columns: 1fr; }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
