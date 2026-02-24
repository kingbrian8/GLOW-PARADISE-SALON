export default async function Navbar() {
    const nav = document.createElement('nav');
    nav.className = 'navbar glass';

    nav.innerHTML = `
        <div class="nav-container section-container">
            <a href="/" class="logo brand-font" data-link>Glow Paradise Salon</a>
            
            <ul class="nav-links">
                <li><a href="/" data-link>Home</a></li>
                <li><a href="/services" data-link>Services</a></li>
                <li><a href="/gallery" data-link>Gallery</a></li>
                <li><a href="/about" data-link>About</a></li>
                <li><a href="/contact" data-link>Contact</a></li>
                <li><a href="/services" class="nav-cta" data-link>Book Now</a></li>
            </ul>

            <div class="mobile-menu-btn">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;

    // Add styles for Navbar
    const styles = `
        .navbar {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            z-index: 1000;
            transition: var(--transition-smooth);
        }
        
        .nav-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem 2rem;
        }

        .logo {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--primary-gold);
            text-transform: uppercase;
        }

        .nav-links {
            display: flex;
            gap: 2rem;
            list-style: none;
            align-items: center;
        }

        .nav-links a {
            font-size: 0.9rem;
            font-weight: 500;
            color: var(--text-main);
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }

        .nav-links a:hover, .nav-links a.active {
            color: var(--primary-gold);
        }

        .nav-cta {
            background: var(--primary-gold);
            color: var(--bg-dark) !important;
            padding: 0.8rem 1.5rem;
            border-radius: 4px;
            font-weight: 700 !important;
        }

        .nav-cta:hover {
            background: var(--primary-gold-light);
            transform: translateY(-2px);
        }

        .mobile-menu-btn {
            display: none;
            flex-direction: column;
            gap: 6px;
            cursor: pointer;
        }

        .mobile-menu-btn span {
            width: 25px;
            height: 2px;
            background: var(--primary-gold);
            transition: var(--transition-smooth);
        }

        @media (max-width: 768px) {
            .nav-links {
                display: none;
            }
            .mobile-menu-btn {
                display: flex;
            }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return nav;
}
