export default async function Home() {
    const container = document.createElement('div');
    container.className = 'home-page fade-in';

    container.innerHTML = `
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="hero-overlay"></div>
            <div class="section-container hero-content">
                <h1 class="brand-font">Glow Paradise Salon</h1>
                <h2>Professional Beauty Services</h2>
                <p>Experience personalised beauty care in a calm and welcoming space. Every service is delivered with precision, attention to detail, and professionalism.</p>
                <div class="hero-actions">
                    <a href="/services" class="cta-button primary" data-link>Book Now</a>
                </div>
            </div>
        </section>

        <!-- About Preview -->
        <section class="about-preview section-container">
            <div class="preview-grid">
                <div class="preview-text">
                    <h5 class="subtitle">ABOUT US</h5>
                    <h2 class="brand-font">Where Beauty Meets Perfection</h2>
                    <p>Glow Paradise Salon is a dedicated solo beauty studio focused on quality, detail, and client satisfaction. Each client receives personalised care and professional service tailored to their unique style.</p>
                    <a href="/about" class="cta-button secondary" data-link>Learn More</a>
                </div>
                <div class="preview-image glass">
                    <!-- Image placeholder -->
                    <div class="image-mockup"></div>
                </div>
            </div>
        </section>

        <!-- Services Preview -->
        <section class="services-preview">
            <div class="section-container">
                <h5 class="subtitle centered">OUR SERVICES</h5>
                <h2 class="brand-font centered">Premium Care for You</h2>
                <p class="centered-p">Select a service below to receive a personalised price estimate.</p>
                
                <div class="services-grid">
                    <!-- Service cards will be mapped here -->
                    <div class="service-card glass">
                        <h3>Manicure & Pedicure</h3>
                        <p>Professional nail grooming, shaping, and polish application.</p>
                        <a href="/estimate?service=nails" class="estimate-link" data-link>Get Price Estimate</a>
                    </div>
                    <div class="service-card glass">
                        <h3>Eyelashes</h3>
                        <p>Classic, hybrid, or volume lash extensions tailored to your desired look.</p>
                        <a href="/estimate?service=lashes" class="estimate-link" data-link>Get Price Estimate</a>
                    </div>
                    <div class="service-card glass">
                        <h3>Hairstyling</h3>
                        <p>Custom styling for events or everyday elegance.</p>
                        <a href="/estimate?service=hair" class="estimate-link" data-link>Get Price Estimate</a>
                    </div>
                </div>
                
                <div class="centered">
                    <a href="/services" class="cta-button outline" data-link>View All Services</a>
                </div>
            </div>
        </section>

        <!-- How It Works -->
        <section class="how-it-works glass">
            <div class="section-container">
                <h2 class="brand-font centered">Simple Process</h2>
                <div class="steps-grid">
                    <div class="step">
                        <span class="step-num">01</span>
                        <h4>Select your service</h4>
                    </div>
                    <div class="step">
                        <span class="step-num">02</span>
                        <h4>Submit your style request</h4>
                    </div>
                    <div class="step">
                        <span class="step-num">03</span>
                        <h4>Receive your personalised price</h4>
                    </div>
                    <div class="step">
                        <span class="step-num">04</span>
                        <h4>Confirm and secure your appointment</h4>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="final-cta section-container">
            <div class="cta-box glass">
                <h2 class="brand-font">Ready to Transform Your Look?</h2>
                <a href="/services" class="cta-button primary" data-link>Get Price Estimate</a>
            </div>
        </section>
    `;

    const styles = `
        .hero-section {
            height: 90vh;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            position: relative;
            background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80');
            background-size: cover;
            background-position: center;
        }

        .hero-content h1 {
            font-size: 4rem;
            color: var(--primary-gold);
            margin-bottom: 1rem;
        }

        .hero-content h2 {
            font-size: 1.5rem;
            text-transform: uppercase;
            letter-spacing: 0.3em;
            margin-bottom: 2rem;
            color: var(--text-main);
        }

        .hero-content p {
            max-width: 600px;
            margin: 0 auto 3rem;
            font-size: 1.1rem;
            color: var(--text-main);
        }

        .subtitle {
            color: var(--primary-gold);
            letter-spacing: 0.2em;
            margin-bottom: 1rem;
            display: block;
        }

        .centered { text-align: center; }
        .centered-p { text-align: center; max-width: 600px; margin: 0 auto 3rem; }

        .preview-grid {
            display: grid;
            grid-template-columns: 1.2fr 1fr;
            gap: 4rem;
            align-items: center;
        }

        .image-mockup {
            height: 400px;
            background: linear-gradient(45deg, #1a1a1a, #2a2a2a);
            border-radius: 8px;
        }

        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-bottom: 4rem;
        }

        .service-card {
            padding: 3rem 2rem;
            text-align: center;
            transition: var(--transition-smooth);
        }

        .service-card:hover {
            transform: translateY(-10px);
            border-color: var(--primary-gold);
        }

        .service-card h3 {
            color: var(--primary-gold);
            margin-bottom: 1rem;
        }

        .estimate-link {
            display: inline-block;
            margin-top: 1.5rem;
            color: var(--primary-gold-light);
            font-weight: 600;
            border-bottom: 1px solid transparent;
        }

        .estimate-link:hover {
            border-color: var(--primary-gold-light);
        }

        .steps-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
        }

        .step-num {
            font-family: var(--font-heading);
            font-size: 3rem;
            color: rgba(212, 175, 55, 0.2);
            font-weight: 800;
            display: block;
        }

        .cta-button {
            display: inline-block;
            padding: 1rem 2.5rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            border-radius: 4px;
        }

        .cta-button.primary { background: var(--primary-gold); color: var(--bg-dark); }
        .cta-button.secondary { border: 1px solid var(--primary-gold); color: var(--primary-gold); }
        .cta-button.outline { border: 1px solid var(--text-muted); color: var(--text-main); }
        
        .cta-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }

        .cta-box {
            padding: 4rem;
            text-align: center;
            border-radius: 8px;
        }

        .cta-box h2 { margin-bottom: 2rem; font-size: 2.5rem; }

        @media (max-width: 768px) {
            .hero-content h1 { font-size: 2.5rem; }
            .preview-grid { grid-template-columns: 1fr; }
            .cta-box { padding: 2rem; }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
