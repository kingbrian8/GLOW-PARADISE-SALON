export default async function Gallery() {
    const container = document.createElement('div');
    container.className = 'gallery-page section-container fade-in';

    const categories = [
        {
            title: 'Hairstyles & Braids',
            images: [
                { src: '/assets/images/hair_wavy.jpg', alt: 'Wavy hairstyle' },
                { src: '/assets/images/braids_blonde.jpg', alt: 'Blonde braids' },
                { src: '/assets/images/braids_cornrows.jpg', alt: 'Cornrows design' }
            ]
        },
        {
            title: 'Nail Art',
            images: [
                { src: '/assets/images/nails_french.jpg', alt: 'French manicure' },
                { src: '/assets/images/nails_festive.jpg', alt: 'Festive nail art' }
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
