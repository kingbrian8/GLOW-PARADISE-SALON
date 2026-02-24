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
                            <select id="time" name="time" required class="glass-select">
                                <option value="" disabled selected>Select time</option>
                                <option value="08:00">08:00 AM</option>
                                <option value="09:00">09:00 AM</option>
                                <option value="10:00">10:00 AM</option>
                                <option value="11:00">11:00 AM</option>
                                <option value="12:00">12:00 PM</option>
                                <option value="13:00">01:00 PM</option>
                                <option value="14:00">02:00 PM</option>
                                <option value="15:00">03:00 PM</option>
                                <option value="16:00">04:00 PM</option>
                                <option value="17:00">05:00 PM</option>
                                <option value="18:00">06:00 PM</option>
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

    // Handle form and voice recording
    setTimeout(() => {
        const form = container.querySelector('#estimate-form');
        const voiceBtn = container.querySelector('.voice-btn');
        let mediaRecorder;
        let audioChunks = [];
        let isRecording = false;

        if (voiceBtn) {
            voiceBtn.addEventListener('click', async () => {
                if (!isRecording) {
                    try {
                        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                        mediaRecorder = new MediaRecorder(stream);
                        audioChunks = [];

                        mediaRecorder.ondataavailable = (event) => {
                            audioChunks.push(event.data);
                        };

                        mediaRecorder.onstop = () => {
                            const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
                            const audioUrl = URL.createObjectURL(audioBlob);
                            voiceBtn.innerHTML = `
                                <span class="upload-icon">✅</span>
                                <span>Voice Note Captured</span>
                            `;
                            voiceBtn.classList.remove('is-recording');
                            voiceBtn.classList.add('captured');
                        };

                        mediaRecorder.start();
                        isRecording = true;
                        voiceBtn.innerHTML = `
                            <span class="upload-icon pulse">🔴</span>
                            <span>Stop Recording</span>
                        `;
                        voiceBtn.classList.add('is-recording');
                    } catch (err) {
                        console.error('Error accessing microphone:', err);
                        alert('Could not access microphone. Please check your browser permissions.');
                    }
                } else {
                    mediaRecorder.stop();
                    mediaRecorder.stream.getTracks().forEach(track => track.stop());
                    isRecording = false;
                }
            });
        }

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                const formData = new FormData(form);
                const requestData = {
                    id: Date.now(),
                    fullName: formData.get('fullName'),
                    phone: formData.get('phone'),
                    email: formData.get('email'),
                    service: formData.get('service'),
                    description: formData.get('description'),
                    date: formData.get('date'),
                    time: formData.get('time'),
                    hasVoiceNote: voiceBtn.classList.contains('captured'),
                    timestamp: new Date().toISOString(),
                    status: 'new'
                };

                // Save to localStorage (Option C)
                const existingRequests = JSON.parse(localStorage.getItem('glow_requests') || '[]');
                existingRequests.push(requestData);
                localStorage.setItem('glow_requests', JSON.stringify(existingRequests));

                // Trigger Email Notification (Option B - mailto fallback)
                const subject = encodeURIComponent(`New Price Estimate Request: ${requestData.fullName}`);
                const body = encodeURIComponent(
                    `New Request Details:\n\n` +
                    `Client: ${requestData.fullName}\n` +
                    `Service: ${requestData.service}\n` +
                    `Date: ${requestData.date}\n` +
                    `Time: ${requestData.time}\n\n` +
                    `Description: ${requestData.description}\n\n` +
                    `Contact: ${requestData.phone} / ${requestData.email}`
                );

                window.location.href = `mailto:glowparadisesalon@gmail.com?subject=${subject}&body=${body}`;

                // Small delay to allow mailto to trigger before navigation
                setTimeout(() => {
                    import('../router.js').then(m => m.navigateTo('/success'));
                }, 500);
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

        option {
            background: #0f0f0f;
            color: #fff;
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

        .voice-btn.is-recording {
            border-color: #ff4d4d;
            background: rgba(255, 77, 77, 0.05);
        }

        .voice-btn.captured {
            border-color: #25D366;
            background: rgba(37, 211, 102, 0.05);
            color: #25D366;
        }

        .pulse {
            animation: pulse-red 1.5s infinite;
        }

        @keyframes pulse-red {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.7; }
            100% { transform: scale(1); opacity: 1; }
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
