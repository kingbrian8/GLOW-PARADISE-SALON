export default async function Navbar() {
    const nav = document.createElement('nav');
    nav.className = 'navbar glass';

    nav.innerHTML = `
        <div class="nav-container section-container">
            <a href="/" class="logo brand-font" data-link>
                <img src="/assets/logo.png" alt="Glow Paradise Salon Logo" id="nav-logo">
            </a>
            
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
            padding: 1rem 2rem;
        }

        .logo {
            display: flex;
            align-items: center;
        }

        #nav-logo {
            height: 60px;
            width: auto;
            transition: var(--transition-smooth);
            mix-blend-mode: screen; /* Removes black background */
        }

        .logo:hover #nav-logo {
            transform: scale(1.05);
            filter: drop-shadow(0 0 8px var(--primary-neon));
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
            position: relative;
        }

        .nav-links a::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--primary-neon);
            transition: var(--transition-smooth);
            box-shadow: 0 0 10px var(--primary-neon);
        }

        .nav-links a:hover::after, .nav-links a.active::after {
            width: 100%;
        }

        .nav-links a:hover, .nav-links a.active {
            color: var(--primary-neon);
        }

        .nav-cta {
            background: linear-gradient(135deg, var(--primary-neon), var(--secondary-neon));
            color: #fff !important;
            padding: 0.8rem 1.8rem;
            border-radius: 50px;
            font-weight: 700 !important;
            box-shadow: 0 4px 15px rgba(255, 0, 255, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .nav-cta:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(255, 0, 255, 0.5);
            filter: brightness(1.1);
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
            background: var(--primary-neon);
            transition: var(--transition-smooth);
            box-shadow: 0 0 5px var(--primary-neon);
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
