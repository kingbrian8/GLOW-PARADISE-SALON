export default async function Admin() {
    const container = document.createElement('div');
    container.className = 'admin-page fade-in';

    const renderRequests = () => {
        const requests = JSON.parse(localStorage.getItem('glow_requests') || '[]');
        if (requests.length === 0) {
            return '<div class="placeholder-msg glass">No new price requests found.</div>';
        }

        return requests.reverse().map(req => `
            <div class="request-row glass" data-id="${req.id}">
                <div class="req-info">
                    <strong>${req.fullName}</strong>
                    <p>${req.service} • ${req.date} at ${req.time}</p>
                    <p class="req-desc">"${req.description}"</p>
                    ${req.hasVoiceNote ? '<span class="voice-badge">🎤 Voice Note Attached</span>' : ''}
                </div>
                <div class="req-meta">
                    <div class="req-date">${new Date(req.timestamp).toLocaleDateString()}</div>
                    <div class="req-actions">
                        <button class="action-btn set-price" onclick="window.location.href='mailto:${req.email}?subject=Price Estimate for Your ${req.service}'">Reply via Email</button>
                        <button class="action-btn reject delete-req" data-id="${req.id}">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    };

    container.innerHTML = `
        <div class="admin-layout">
            <aside class="admin-sidebar glass">
                <div class="admin-logo brand-font">Owner Panel</div>
                <nav class="admin-nav">
                    <button class="nav-item active" data-tab="requests">Bookings</button>
                    <button class="nav-item" data-tab="calendar">Schedule</button>
                    <button class="nav-item" data-tab="settings">Settings</button>
                </nav>
                <div class="sidebar-footer">
                    <button id="clear-data" class="action-btn reject full-width">Clear All Logs</button>
                </div>
            </aside>

            <main class="admin-content">
                <header class="admin-header glass">
                    <h2 id="tab-title">Recent Price Requests</h2>
                    <div class="admin-user">Welcome Back, Owner</div>
                </header>

                <div id="tab-content" class="tab-content">
                    <div class="requests-list">
                        ${renderRequests()}
                    </div>
                </div>
            </main>
        </div>
    `;

    // Event Delegation for dynamic buttons
    setTimeout(() => {
        container.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-req')) {
                const id = e.target.dataset.id;
                const requests = JSON.parse(localStorage.getItem('glow_requests') || '[]');
                const filtered = requests.filter(r => r.id != id);
                localStorage.setItem('glow_requests', JSON.stringify(filtered));
                container.querySelector('.requests-list').innerHTML = renderRequests();
            }

            if (e.target.id === 'clear-data') {
                if (confirm('Are you sure you want to clear all requests?')) {
                    localStorage.removeItem('glow_requests');
                    container.querySelector('.requests-list').innerHTML = renderRequests();
                }
            }

            // Tab highlighting (Visual only for now)
            if (e.target.classList.contains('nav-item')) {
                document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
                e.target.classList.add('active');
            }
        });
    }, 0);

    const styles = `
        .admin-page { min-height: 100vh; background: #050505; color: white; }
        .admin-layout { display: flex; min-height: 100vh; }
        
        .admin-sidebar { width: 280px; border-right: 1px solid var(--glass-border); padding: 2rem; display: flex; flex-direction: column; }
        .admin-logo { font-size: 1.5rem; color: var(--primary-neon); margin-bottom: 3rem; text-shadow: 0 0 10px var(--primary-neon); }
        
        .admin-nav { display: flex; flex-direction: column; gap: 0.5rem; flex: 1; }
        .nav-item { 
            background: none; border: none; text-align: left; padding: 1rem 1.5rem; 
            color: var(--text-muted); font-size: 1rem; cursor: pointer; border-radius: 4px;
            transition: var(--transition-smooth);
        }
        .nav-item:hover, .nav-item.active { background: rgba(255, 0, 255, 0.1); color: var(--primary-neon); }
        
        .admin-content { flex: 1; padding: 2rem; }
        .admin-header { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem 2rem; border-radius: 8px; margin-bottom: 2rem; }
        .admin-header h2 { font-size: 1.8rem; color: var(--primary-neon); }

        .request-row { padding: 2rem; display: flex; justify-content: space-between; align-items: flex-start; border-radius: 8px; margin-bottom: 1.5rem; transition: 0.3s; }
        .request-row:hover { border-color: var(--primary-neon); box-shadow: 0 0 15px rgba(255, 0, 255, 0.1); }
        
        .req-info strong { font-size: 1.2rem; color: var(--accent-neon); display: block; margin-bottom: 0.5rem; }
        .req-desc { font-style: italic; color: var(--text-muted); margin: 1rem 0; font-size: 0.95rem; }
        .voice-badge { display: inline-block; background: rgba(0, 255, 255, 0.1); color: var(--accent-neon); padding: 4px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; margin-top: 0.5rem; }
        
        .req-meta { text-align: right; display: flex; flex-direction: column; gap: 1rem; }
        .req-date { font-size: 0.85rem; color: var(--text-muted); }
        
        .action-btn { padding: 0.7rem 1.2rem; border-radius: 4px; font-weight: 600; cursor: pointer; transition: 0.3s; }
        .set-price { background: var(--primary-neon); color: white; border: none; }
        .reject { background: none; border: 1px solid #ff4d4d; color: #ff4d4d; }
        .full-width { width: 100%; }

        .placeholder-msg { padding: 4rem; text-align: center; color: var(--text-muted); }

        @media (max-width: 768px) {
            .admin-layout { flex-direction: column; }
            .admin-sidebar { width: 100%; height: auto; border-right: none; border-bottom: 1px solid var(--glass-border); padding: 1.5rem; }
            .request-row { flex-direction: column; gap: 1.5rem; }
            .req-meta { text-align: left; }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}

const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

return container;
}
