export const routes = {
    '/': { title: 'Home', page: 'home' },
    '/services': { title: 'Our Services', page: 'services' },
    '/estimate': { title: 'Get Price Estimate', page: 'estimate' },
    '/gallery': { title: 'Gallery', page: 'gallery' },
    '/about': { title: 'About Us', page: 'about' },
    '/contact': { title: 'Contact Us', page: 'contact' },
    '/policy': { title: 'Salon Policy', page: 'policy' },
    '/admin': { title: 'Admin Dashboard', page: 'admin' },
    '/success': { title: 'Thank You', page: 'success' },
    '/confirm': { title: 'Client Approval', page: 'confirm' }
};

export const navigateTo = (url) => {
    history.pushState(null, null, url);
    router();
};

export const router = async () => {
    const path = window.location.pathname;
    const route = routes[path] || routes['/'];

    document.title = `Glow Paradise Salon | ${route.title}`;

    try {
        const { default: Page } = await import(`./pages/${route.page}.js`);
        const app = document.getElementById('app');
        app.innerHTML = '';
        app.appendChild(await Page());
        
        // Scroll to top on navigation
        window.scrollTo(0, 0);
        
        // Update active links in navbar
        updateActiveLinks(path);
    } catch (error) {
        console.error('Page loading failed:', error);
        document.getElementById('app').innerHTML = `
            <div class="section-container">
                <h1>404 - Page Not Found</h1>
                <p>Sorry, the page you are looking for does not exist.</p>
                <a href="/" class="cta-button" data-link>Go Home</a>
            </div>
        `;
    }
};

function updateActiveLinks(path) {
    document.querySelectorAll('[data-link]').forEach(link => {
        if (link.getAttribute('href') === path) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

window.addEventListener('popstate', router);

document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', e => {
        if (e.target.matches('[data-link]')) {
            e.preventDefault();
            navigateTo(e.target.href);
        }
    });
    router();
});
