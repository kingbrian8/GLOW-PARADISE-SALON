export const routes = {
 '/': {title:'Home',page:'home'}, '/services': {title:'Our Services',page:'services'}, '/gallery': {title:'Gallery',page:'gallery'}, '/about': {title:'About Us',page:'about'}, '/contact': {title:'Contact Us',page:'contact'}, '/policy': {title:'Salon Policy',page:'policy'}, '/estimate': {title:'Preview',page:'preview'}, '/admin': {title:'Preview',page:'preview'}, '/success': {title:'Preview',page:'preview'}, '/confirm': {title:'Preview',page:'preview'}
};
export const navigateTo = url => { const parsed = new URL(url, location.origin); location.hash = '#' + parsed.pathname + parsed.search; };
export const router = async () => {
 const fragment = location.hash.slice(1) || '/'; const path = fragment.split('?')[0]; const route = routes[path] || routes['/'];
 document.title = `Glow Paradise Salon | ${route.title}`;
 try { const {default:Page} = await import(`./pages/${route.page}.js`); const app=document.getElementById('app'); app.replaceChildren(await Page()); window.scrollTo(0,0); }
 catch(error){ console.error('Page loading failed:', error); document.getElementById('app').textContent='This preview page could not be loaded.'; }
};
window.addEventListener('hashchange', router);
document.addEventListener('DOMContentLoaded', () => {
 document.body.addEventListener('submit', e => { e.preventDefault(); e.stopImmediatePropagation(); alert('This is a portfolio preview. Submissions are disabled.'); }, true);
 document.body.addEventListener('click', e => { const link = e.target.closest('a'); if(!link) return; if(link.matches('[data-link]')) {e.preventDefault(); navigateTo(link.getAttribute('href'));} else if (/^(mailto:|tel:|https?:\/\/(wa\.me|api\.whatsapp\.com))/i.test(link.getAttribute('href') || '')) {e.preventDefault(); alert('This is a portfolio preview. Contact and bookings are disabled.');} });
 router();
});