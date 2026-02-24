export default async function Footer() {
    const footer = document.createElement('div');
    footer.className = 'footer-content glass';

    footer.innerHTML = `
        <div class="section-container">
            <div class="footer-grid">
                <div class="footer-info">
                    <h3 class="brand-font">Glow Paradise Salon</h3>
                    <p>Professional beauty services delivered with precision and care.</p>
                </div>
                <div class="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/services" data-link>Services</a></li>
                        <li><a href="/gallery" data-link>Gallery</a></li>
                        <li><a href="/policy" data-link>Salon Policy</a></li>
                    </ul>
                </div>
                <div class="footer-contact">
                    <h4>Contact</h4>
                    <p>Email: info@glowparadise.com</p>
                    <p>Location: [Insert Area, City]</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; ${new Date().getFullYear()} Glow Paradise Salon. All Rights Reserved.</p>
            </div>
        </div>
    `;

    const styles = `
        #footer {
            margin-top: 4rem;
        }

        .footer-content {
            border-top: 1px solid var(--glass-border);
            padding: 4rem 0 2rem;
            background: linear-gradient(to top, rgba(138, 43, 226, 0.05), transparent);
        }

        .footer-grid {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr;
            gap: 4rem;
            margin-bottom: 4rem;
        }

        .footer-info h3 {
            color: var(--primary-neon);
            margin-bottom: 1.5rem;
            font-size: 1.8rem;
            text-shadow: 0 0 10px var(--primary-neon);
        }

        .footer-links h4, .footer-contact h4 {
            color: var(--accent-neon);
            margin-bottom: 1.5rem;
            text-transform: uppercase;
            font-size: 0.9rem;
            letter-spacing: 0.15em;
            text-shadow: 0 0 5px rgba(0, 255, 255, 0.3);
        }

        .footer-links ul {
            list-style: none;
        }

        .footer-links li {
            margin-bottom: 0.8rem;
        }

        .footer-links a:hover {
            color: var(--primary-neon);
            padding-left: 5px;
        }

        .footer-bottom {
            padding-top: 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            text-align: center;
            color: var(--text-muted);
            font-size: 0.8rem;
        }

        @media (max-width: 768px) {
            .footer-grid {
                grid-template-columns: 1fr;
                gap: 2rem;
            }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return footer;
}
