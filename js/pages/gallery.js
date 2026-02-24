export default async function Gallery() {
    const container = document.createElement('div');
    container.className = 'gallery-page section-container fade-in';

    const categories = [
        { title: 'Hairstyles', images: [1, 2, 3, 4] },
        { title: 'Dreadlocks', images: [1, 2, 3] },
        { title: 'Colour Transformations', images: [1, 2] },
        { title: 'Nails', images: [1, 2, 3, 4] },
        { title: 'Lashes', images: [1, 2] }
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
                                <div class="image-placeholder"></div>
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

        .gallery-item:hover { transform: scale(1.03); border-color: var(--primary-gold); }
        .image-placeholder { width: 100%; height: 100%; background: linear-gradient(45deg, #1a1a1a, #2a2a2a); }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
