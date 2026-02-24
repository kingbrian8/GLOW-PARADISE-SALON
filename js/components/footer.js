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
                <div class="footer-newsletter">
                    <h4>Stay Glowy</h4>
                    <p>Subscribe to receive salon updates and exclusive offers.</p>
                    <form class="newsletter-form">
                        <input type="email" placeholder="Your Email" class="newsletter-input" required>
                        <button type="submit" class="newsletter-btn">Subscribe</button>
                    </form>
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

        .footer-links h4, .footer-newsletter h4 {
            color: var(--accent-neon);
            margin-bottom: 1.5rem;
            text-transform: uppercase;
            font-size: 0.9rem;
            letter-spacing: 0.15em;
            text-shadow: 0 0 5px rgba(0, 255, 255, 0.3);
        }

        .footer-newsletter p {
            font-size: 0.9rem;
            color: var(--text-muted);
            margin-bottom: 1.5rem;
        }

        .newsletter-form {
            display: flex;
            gap: 0.5rem;
        }

        .newsletter-input {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--glass-border);
            padding: 0.8rem 1rem;
            border-radius: 4px;
            color: #fff;
            width: 100%;
            outline: none;
            transition: var(--transition-smooth);
        }

        .newsletter-input:focus {
            border-color: var(--accent-neon);
            box-shadow: 0 0 10px rgba(0, 255, 255, 0.2);
        }

        .newsletter-btn {
            background: linear-gradient(135deg, var(--primary-neon), var(--secondary-neon));
            color: #fff;
            border: none;
            padding: 0.85rem 1.2rem;
            border-radius: 4px;
            font-weight: 600;
            white-space: nowrap;
            transition: var(--transition-smooth);
        }

        .newsletter-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(255, 0, 255, 0.4);
            filter: brightness(1.2);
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
