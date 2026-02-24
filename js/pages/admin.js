export default async function Admin() {
    const container = document.createElement('div');
    container.className = 'admin-page fade-in';

    container.innerHTML = `
        <div class="admin-layout">
            <aside class="admin-sidebar glass">
                <div class="admin-logo brand-font">Admin Panel</div>
                <nav class="admin-nav">
                    <button class="nav-item active" data-tab="requests">New Requests <span class="badge">3</span></button>
                    <button class="nav-item" data-tab="appointments">Appointments</button>
                    <button class="nav-item" data-tab="calendar">Calendar</button>
                    <button class="nav-item" data-tab="services">Services</button>
                    <button class="nav-item" data-tab="clients">Client DB</button>
                    <button class="nav-item" data-tab="settings">Settings</button>
                </nav>
            </aside>

            <main class="admin-content">
                <header class="admin-header glass">
                    <h2 id="tab-title">New Price Requests</h2>
                    <div class="admin-user">Welcome, Owner</div>
                </header>

                <div id="tab-content" class="tab-content">
                    <!-- Dynamic content based on tab -->
                    <div class="requests-list">
                        <div class="request-row glass">
                            <div class="req-info">
                                <strong>Sarah Johnson</strong>
                                <p>Dreadlocks • Length: Shoulders • Color: Black</p>
                            </div>
                            <div class="req-date">Requested: Mar 10, 14:00</div>
                            <div class="req-actions">
                                <button class="action-btn set-price">Set Price & Approve</button>
                                <button class="action-btn reject">Decline</button>
                            </div>
                        </div>
                        <div class="request-row glass">
                            <div class="req-info">
                                <strong>Michael Smith</strong>
                                <p>Manicure & Pedicure • Special: Matte Finish</p>
                            </div>
                            <div class="req-date">Requested: Mar 12, 10:00</div>
                            <div class="req-actions">
                                <button class="action-btn set-price">Set Price & Approve</button>
                                <button class="action-btn reject">Decline</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    `;

    // Tab switching logic
    setTimeout(() => {
        const navItems = document.querySelectorAll('.nav-item');
        const tabTitle = document.getElementById('tab-title');
        const tabContent = document.getElementById('tab-content');

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                const tab = item.dataset.tab;
                tabTitle.innerText = item.innerText.split(' ')[0] + (tab === 'requests' ? ' Price Requests' : '');

                // Simulate content change
                if (tab === 'appointments') {
                    tabContent.innerHTML = '<div class="placeholder-msg glass">Next appointment: <b>Jane Doe</b> at 11:30 AM Today</div>';
                } else if (tab === 'calendar') {
                    tabContent.innerHTML = '<div class="calendar-mockup glass">📅 Monthly Calendar View Placeholder</div>';
                } else {
                    tabContent.innerHTML = `<div class="placeholder-msg glass">Managing your ${tab}...</div>`;
                }
            });
        });
    }, 0);

    const styles = `
        .admin-page { height: 100vh; background: #050505; color: white; overflow: hidden; }
        .admin-layout { display: flex; height: 100%; }
        
        .admin-sidebar { width: 280px; height: 100%; border-right: 1px solid var(--glass-border); padding: 2rem; display: flex; flex-direction: column; }
        .admin-logo { font-size: 1.5rem; color: var(--primary-gold); margin-bottom: 3rem; }
        
        .admin-nav { display: flex; flex-direction: column; gap: 0.5rem; }
        .nav-item { 
            background: none; border: none; text-align: left; padding: 1rem 1.5rem; 
            color: var(--text-muted); font-size: 1rem; cursor: pointer; border-radius: 4px;
            transition: var(--transition-smooth); display: flex; justify-content: space-between; align-items: center;
        }
        .nav-item:hover, .nav-item.active { background: rgba(212, 175, 55, 0.1); color: var(--primary-gold); }
        .badge { background: var(--primary-gold); color: black; padding: 2px 8px; border-radius: 10px; font-size: 0.7rem; font-weight: 700; }

        .admin-content { flex: 1; padding: 2rem; overflow-y: auto; }
        .admin-header { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem 2rem; border-radius: 8px; margin-bottom: 2rem; }
        .admin-header h2 { font-size: 1.8rem; color: var(--primary-gold); }

        .request-row { padding: 1.5rem 2rem; display: flex; justify-content: space-between; align-items: center; border-radius: 8px; margin-bottom: 1rem; border: 1px solid rgba(255,255,255,0.05); }
        .req-info p { color: var(--text-muted); font-size: 0.9rem; margin-top: 0.3rem; }
        .req-date { font-size: 0.9rem; color: var(--primary-gold-light); }
        
        .action-btn { padding: 0.6rem 1.2rem; border-radius: 4px; font-weight: 600; cursor: pointer; transition: 0.3s; }
        .set-price { background: var(--primary-gold); color: black; border: none; }
        .reject { background: none; border: 1px solid #ff4d4d; color: #ff4d4d; margin-left: 0.5rem; }
        
        .placeholder-msg, .calendar-mockup { padding: 4rem; text-align: center; border-radius: 8px; }

        @media (max-width: 900px) {
            .admin-sidebar { width: 80px; padding: 1rem; }
            .admin-logo, .nav-item span { display: none; }
            .badge { position: absolute; top: 0; right: 0; }
            .nav-item { padding: 1rem; justify-content: center; position: relative; }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
