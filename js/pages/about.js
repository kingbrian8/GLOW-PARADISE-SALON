export default async function About() {
    const container = document.createElement('div');
    container.className = 'about-page section-container fade-in';

    container.innerHTML = `
        <div class="about-container">
            <section class="about-hero">
                <h1 class="brand-font">About Glow Paradise Salon</h1>
                <p class="lead">Glow Paradise Salon was founded with a passion for beauty, creativity, and attention to detail. As a solo stylist, every appointment is handled with dedication and care to ensure each client leaves feeling confident and satisfied.</p>
            </section>

            <div class="about-grid">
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
                <div class="about-image glass">
                    <img src="/assets/images/hair_wavy.jpg" alt="Salon Transformation" class="about-img">
                </div>
            </div>
        </div>
    `;

    const styles = `
        .about-page { margin-top: 6rem; }
        .about-hero { text-align: center; max-width: 800px; margin: 0 auto 6rem; }
        .about-hero h1 { font-size: 3.5rem; color: var(--primary-gold); margin-bottom: 2rem; }
        .lead { font-size: 1.2rem; color: var(--text-main); line-height: 1.8; }
        
        .about-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 8px;
        }

        @media (max-width: 768px) {
            .about-grid { grid-template-columns: 1fr; }
            .about-hero h1 { font-size: 2.5rem; }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
