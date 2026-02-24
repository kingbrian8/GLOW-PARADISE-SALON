import { router } from './js/router.js';
import Navbar from './js/components/navbar.js';
import Footer from './js/components/footer.js';

const init = async () => {
    const header = document.getElementById('header');
    const footer = document.getElementById('footer');

    header.appendChild(await Navbar());
    footer.appendChild(await Footer());

    // Router handles the #app content
};

init();
