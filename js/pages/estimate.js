export default async function Estimate() {
    const container = document.createElement('div');
    container.className = 'estimate-page section-container fade-in';

    const urlParams = new URLSearchParams(window.location.search);
    const selectedServiceId = urlParams.get('service') || '';

    const servicesMap = {
        'nails': 'Manicure & Pedicure',
        'lashes': 'Eyelashes',
        'styling': 'Hairstyling',
        'locs': 'Dreadlocks',
        'color': 'Hair Colouring',
        'cuts': 'Hair Cuts',
        'spa': 'Foot Spa'
    };

    const selectedServiceName = servicesMap[selectedServiceId] || '';

    container.innerHTML = `
        <div class="form-container glass">
            <header class="form-header">
                <h1 class="brand-font">Get Your Personalised Price Estimate</h1>
                <p>Please complete the form below to receive an accurate quote.</p>
            </header>

            <form id="estimate-form" class="estimate-form">
                <div class="form-section">
                    <h3>Personal Information</h3>
                    <div class="form-group">
                        <label for="fullName">Full Name</label>
                        <input type="text" id="fullName" name="fullName" required placeholder="John Doe">
                    </div>
                    <div class="form-group-row">
                        <div class="form-group">
                            <label for="phone">Phone Number</label>
                            <input type="tel" id="phone" name="phone" required placeholder="012 345 6789">
                        </div>
                        <div class="form-group">
                            <label for="email">Email Address</label>
                            <input type="email" id="email" name="email" required placeholder="john@example.com">
                        </div>
                    </div>
                </div>

                <div class="form-section">
                    <h3>Service Details</h3>
                    <div class="form-group">
                        <label for="service">Selected Service</label>
                        <select id="service" name="service" required>
                            <option value="">Select a service</option>
                            ${Object.entries(servicesMap).map(([id, name]) => `
                                <option value="${id}" ${id === selectedServiceId ? 'selected' : ''}>${name}</option>
                            `).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="description">Describe Your Desired Style</label>
                        <textarea id="description" name="description" rows="5" required placeholder="Include length, size, colour, and any special requests..."></textarea>
                    </div>
                </div>

                <div class="form-grid">
                    <div class="form-section">
                        <h3>Media (Optional)</h3>
                        <div class="upload-area">
                            <label for="reference" class="upload-label">
                                <span class="upload-icon">📷</span>
                                <span>Upload Reference Image</span>
                                <input type="file" id="reference" name="reference" accept="image/*" class="file-input">
                            </label>
                        </div>
                        <div class="upload-area mt-1">
                            <button type="button" class="voice-btn">
                                <span class="upload-icon">🎤</span>
                                <span>Record Voice Note</span>
                            </button>
                        </div>
                    </div>

                    <div class="form-section">
                        <h3>Appointment Preference</h3>
                        <div class="form-group">
                            <label for="date">Preferred Date</label>
                            <input type="date" id="date" name="date" required>
                        </div>
                        <div class="form-group">
                            <label for="time">Preferred Time</label>
                            <select id="time" name="time" required>
                                <option value="">Select time</option>
                                <option value="09:00">09:00 AM</option>
                                <option value="10:00">10:00 AM</option>
                                <option value="11:00">11:00 AM</option>
                                <option value="12:00">12:00 PM</option>
                                <option value="13:00">01:00 PM</option>
                                <option value="14:00">02:00 PM</option>
                                <option value="15:00">03:00 PM</option>
                                <option value="16:00">04:00 PM</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="form-footer">
                    <button type="submit" class="cta-button primary full-width">Submit Price Request</button>
                </div>
            </form>
        </div>
    `;

    // Handle form submission
    setTimeout(() => {
        const form = document.getElementById('estimate-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                // Simulate submission
                import('../router.js').then(m => m.navigateTo('/success'));
            });
        }
    }, 0);

    const styles = `
        .estimate-page { margin-top: 6rem; max-width: 900px; }
        .form-container { padding: 4rem; border-radius: 8px; }
        .form-header { margin-bottom: 3rem; text-align: center; }
        .form-header h1 { color: var(--primary-gold); font-size: 2.5rem; margin-bottom: 0.5rem; }
        
        .form-section { margin-bottom: 2.5rem; }
        .form-section h3 { font-size: 1.2rem; color: var(--primary-gold-light); margin-bottom: 1.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem; }
        
        .form-group { margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .form-group-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        
        label { font-size: 0.9rem; font-weight: 500; color: var(--text-muted); }
        
        input, select, textarea {
            background: rgba(255,255,255,0.05);
            border: 1px solid var(--glass-border);
            padding: 1rem;
            color: var(--text-main);
            border-radius: 4px;
            font-family: inherit;
        }

        input:focus, select:focus, textarea:focus {
            outline: none;
            border-color: var(--primary-gold);
            background: rgba(255,255,255,0.08);
        }

        .upload-area {
            border: 2px dashed var(--glass-border);
            padding: 2rem;
            text-align: center;
            border-radius: 4px;
            transition: var(--transition-smooth);
        }

        .upload-area:hover { border-color: var(--primary-gold); background: rgba(255,255,255,0.03); }
        
        .upload-label, .voice-btn {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            width: 100%;
        }

        .voice-btn {
            background: none;
            color: var(--text-main);
            padding: 1.5rem;
            border: 1px solid var(--glass-border);
            border-radius: 4px;
        }

        .upload-icon { font-size: 2rem; }
        .file-input { display: none; }
        .mt-1 { margin-top: 1rem; }
        
        @media (max-width: 768px) {
            .form-container { padding: 2rem; }
            .form-group-row, .form-grid { grid-template-columns: 1fr; }
        }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    return container;
}
