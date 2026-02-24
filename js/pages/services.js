export default async function Services() {
    const container = document.createElement('div');
    container.className = 'services-page section-container fade-in';

    const services = [
        { id: 'nails', title: 'Manicure & Pedicure', desc: 'Professional nail grooming, shaping, and polish application.' },
        { id: 'lashes', title: 'Eyelashes', desc: 'Classic, hybrid, or volume lash extensions tailored to your desired look.' },
        { id: 'styling', title: 'Hairstyling', desc: 'Custom styling for events or everyday elegance.' },
        { id: 'locs', title: 'Dreadlocks', desc: 'Starter locs, maintenance, retwist, and styling.' },
        { id: 'color', title: 'Hair Colouring', desc: 'Full colour, highlights, touch-ups, and custom blends.' },
        { id: 'cuts', title: 'Hair Cuts', desc: 'Precision cutting for men and women.' },
        { id: 'spa', title: 'Foot Spa', desc: 'Relaxing and rejuvenating foot treatment.' }
    ];

    container.innerHTML = `
        <header class="page-header centered">
            <h1 class="brand-font">Our Services</h1>
            <p>Select a service below to receive a personalised price estimate.</p>
        </header>

        <div class="services-grid">
            ${services.map(s => `
                <div class="service-card glass">
                    <h3>${s.title}</h3>
                    <p>${s.desc}</p>
                    <a href="/estimate?service=${s.id}" class="cta-button primary full-width" data-link>Get Price Estimate</a>
                </div>
            `).join('')}
        </div>
    `;

    const styles = `
        .page-header { margin-bottom: 4rem; margin-top: 6rem;}
        .page-header h1 { font-size: 3rem; color: var(--primary-gold); margin-bottom: 1rem; }
        
        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }

        .full-width { width: 100%; text-align: center; margin-top: 1.5rem; }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
