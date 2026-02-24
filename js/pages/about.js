export default async function About() {
    const container = document.createElement('div');
    container.className = 'about-page section-container fade-in';

    container.innerHTML = `
        <div class="about-container">
            <section class="about-hero">
                <h1 class="brand-font">About Glow Paradise Salon</h1>
                <p class="lead">Glow Paradise Salon was founded with a passion for beauty, creativity, and attention to detail. As a solo stylist, every appointment is handled with dedication and care to ensure each client leaves feeling confident and satisfied.</p>
            </section>

            <div class="about-grid full-width">
                <div class="mission-vision glass">
                    <div class="mv-card">
                        <h2 class="brand-font">Mission</h2>
                        <p>To deliver professional beauty services in a comfortable and welcoming environment.</p>
                    </div>
                    <div class="mv-card">
                        <h2 class="brand-font">Vision</h2>
                        <p>To become a trusted beauty destination known for quality and excellence.</p>
                    </div>
                </div>
            </div>

            <section class="why-choose-us section-spacing">
                <h2 class="brand-font centered">Why Choose Glow Paradise?</h2>
                <div class="why-content glass">
                    <p>As a <strong>Solo Stylist</strong> studio, I offer a unique advantage that larger salons can't match. Here, you aren't just another appointment—you are the sole focus. Enjoy the peace of a private space without the crowded salon noise, and benefit from the consistency of having the same dedicated artist for every single visit.</p>
                </div>
            </section>

            <section class="core-values section-spacing">
                <h2 class="brand-font centered">Our Core Values</h2>
                <div class="values-grid">
                    <div class="value-item glass">
                        <h3>Personalised Care</h3>
                        <p>Every session is one-on-one, tailored specifically to your needs and style goals.</p>
                    </div>
                    <div class="value-item glass">
                        <h3>Premium Quality</h3>
                        <p>I only use the highest quality products to ensure long-lasting and healthy results.</p>
                    </div>
                    <div class="value-item glass">
                        <h3>Comfort & Calm</h3>
                        <p>Relax in a private, welcoming environment designed for your peace of mind.</p>
                    </div>
                </div>
            </section>
        </div>
    `;

    const styles = `
        .about-page { margin-top: 6rem; }
        .about-hero { text-align: center; max-width: 800px; margin: 0 auto 6rem; }
        .about-hero h1 { font-size: 3.5rem; color: var(--primary-gold); margin-bottom: 2rem; }
        .lead { font-size: 1.2rem; color: var(--text-main); line-height: 1.8; }
        
        .about-grid.full-width { grid-template-columns: 1fr; max-width: 800px; margin: 0 auto; }
        
        .section-spacing { margin-top: 6rem; }
        .centered { text-align: center; margin-bottom: 3rem; }
        .centered h2 { color: var(--primary-gold); font-size: 2.5rem; }

        .why-content { padding: 3rem; max-width: 900px; margin: 0 auto; text-align: center; }
        .why-content p { font-size: 1.1rem; line-height: 1.8; color: var(--text-main); }
        .why-content strong { color: var(--primary-neon); }

        .values-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
        }

        .value-item {
            padding: 3rem 2rem;
            text-align: center;
            transition: var(--transition-smooth);
        }

        .value-item:hover {
            transform: translateY(-10px);
            border-color: var(--primary-neon);
            box-shadow: 0 0 20px rgba(255, 0, 255, 0.2);
        }

        .value-item h3 { color: var(--accent-neon); margin-bottom: 1rem; }
        .value-item p { font-size: 0.95rem; color: var(--text-muted); }

        @media (max-width: 768px) {
            .about-hero h1 { font-size: 2.5rem; }
            .why-content { padding: 2rem; }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
