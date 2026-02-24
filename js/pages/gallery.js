export default async function Gallery() {
    const container = document.createElement('div');
    container.className = 'gallery-page section-container fade-in';

    const categories = [
        {
            title: 'Hairstyles & Braids',
            images: [
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.01.jpeg', alt: 'Blonde curls styling' },
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.00 (1).jpeg', alt: 'Straight hair glow up' },
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.01 (1).jpeg', alt: 'Wavy hair profile' },
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.02.jpeg', alt: 'Intricate braid pattern' },
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.03.jpeg', alt: 'Long black twists' },
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.04.jpeg', alt: 'Red braids and curls' }
            ]
        },
        {
            title: 'Nail Art',
            images: [
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.04 (1).jpeg', alt: 'Leopard print with bows' },
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.03 (1).jpeg', alt: 'Festive red holiday nails' },
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.02 (1).jpeg', alt: 'Classic French tips' },
                { src: '/assets/images/WhatsApp Image 2026-02-23 at 20.18.02 (2).jpeg', alt: 'Vibrant pink nails' }
            ]
        }
    ];

    container.innerHTML = `
        <header class="page-header centered">
            <h1 class="brand-font">Our Work</h1>
            <p>Explore our recent transformations and style creations.</p>
        </header>

        <div class="gallery-sections">
            ${categories.map(cat => `
                <section class="gallery-section">
                    <h2 class="brand-font">${cat.title}</h2>
                    <div class="image-grid">
                        ${cat.images.map(img => `
                            <div class="gallery-item glass">
                                <img src="${img.src}" alt="${img.alt}" class="gallery-img">
                            </div>
                        `).join('')}
                    </div>
                </section>
            `).join('')}
        </div>
    `;

    const styles = `
        .page-header { margin: 6rem 0 4rem; }
        .gallery-section { margin-bottom: 6rem; }
        .gallery-section h2 { color: var(--primary-gold); margin-bottom: 2rem; border-left: 4px solid var(--primary-gold); padding-left: 1.5rem; }
        
        .image-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1.5rem;
        }

        .gallery-item {
            aspect-ratio: 1/1;
            border-radius: 8px;
            overflow: hidden;
            transition: var(--transition-smooth);
            cursor: pointer;
        }

        .gallery-item:hover { transform: scale(1.03); border-color: var(--primary-neon); box-shadow: 0 0 20px rgba(255, 0, 255, 0.2); }
        .gallery-img { width: 100%; height: 100%; object-fit: cover; transition: var(--transition-smooth); }
        .gallery-item:hover .gallery-img { filter: brightness(1.1); }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
