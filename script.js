// NEURALIS INTERACTIVE SCRIPTING ENGINE (script.js)

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. BOOT SEQUENCE TERMINAL SIMULATOR
    // ==========================================
    const bootLog = document.getElementById('boot-log');
    const bootProgress = document.getElementById('boot-progress');
    const initBtn = document.getElementById('initialize-system-btn');
    const loaderOverlay = document.getElementById('loader-overlay');

    const bootLines = [
        "SYS: LOADING CORE MEMORY MATRIX...",
        "SYS: ESTABLISHING QUANTUM SYNERGY LINK...",
        "SYS: BIOMETRIC PROTOCOL COMPILING...",
        "SYS: SECURE PORT 9002 OPENED...",
        "SYS: AUDIO WAVEFORM ENGINE MOUNTED...",
        "SYS: CONNECTING NEURALIS LINK CORE v9.18...",
        "SYS: BYPASS CODE INJECTED SUCCESSFULLY...",
        "SYS: BIOLOGICAL CORES ONLINE. SYNAPSE SYNC SECURED."
    ];

    let currentBootLine = 0;
    let progressVal = 0;

    function runBootSequence() {
        if (currentBootLine < bootLines.length) {
            // Append log line
            const logDiv = document.createElement('div');
            logDiv.textContent = bootLines[currentBootLine];
            bootLog.appendChild(logDiv);
            bootLog.scrollTop = bootLog.scrollHeight;
            currentBootLine++;

            // Increment progress
            progressVal += 100 / bootLines.length;
            bootProgress.style.width = `${progressVal}%`;

            // Adjust delay for realism
            const delay = Math.random() * 300 + 200;
            setTimeout(runBootSequence, delay);
        } else {
            // Done booting - show Initialize button
            bootProgress.style.width = "100%";
            initBtn.classList.remove('hidden');
            initBtn.focus();
        }
    }

    // Start boot sequence
    setTimeout(runBootSequence, 500);

    // Click handler to enter main page
    initBtn.addEventListener('click', () => {
        loaderOverlay.classList.add('fade-out');
        setTimeout(() => {
            loaderOverlay.style.display = 'none';
        }, 500);

        // Try playing brief biosystem hum
        playShortBeep(440, 'triangle', 0.15);
        setTimeout(() => {
            playShortBeep(880, 'sine', 0.1);
        }, 150);

        // Run auto-focus on terminal if desktop
        if (window.innerWidth > 768) {
            document.getElementById('terminal-input').focus();
        }
    });


    // ==========================================
    // 2. WEB AUDIO SYNTHESIZER ENGINE
    // ==========================================
    let audioCtx = null;
    let ambientOsc = null;
    let ambientOsc2 = null;
    let ambientGain = null;
    let isSoundOn = false;

    const soundToggleBtn = document.getElementById('sound-toggle');
    const soundIcon = document.getElementById('sound-icon');
    const soundLabel = soundToggleBtn.querySelector('.btn-label');

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    function startAmbientHum() {
        initAudio();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        // Create main deep synth hum osc (44Hz low C triangle)
        ambientOsc = audioCtx.createOscillator();
        ambientOsc.type = 'triangle';
        ambientOsc.frequency.setValueAtTime(44, audioCtx.currentTime); // Low fundamental

        // Create secondary osc for organic beating effect (44.5Hz)
        ambientOsc2 = audioCtx.createOscillator();
        ambientOsc2.type = 'sine';
        ambientOsc2.frequency.setValueAtTime(44.5, audioCtx.currentTime);

        // Lowpass filter to make it sound warm and subtle
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(150, audioCtx.currentTime);

        // Master gain
        ambientGain = audioCtx.createGain();
        ambientGain.gain.setValueAtTime(0.08, audioCtx.currentTime); // low background volume

        // Connect
        ambientOsc.connect(filter);
        ambientOsc2.connect(filter);
        filter.connect(ambientGain);
        ambientGain.connect(audioCtx.destination);

        ambientOsc.start();
        ambientOsc2.start();
    }

    function stopAmbientHum() {
        if (ambientOsc) {
            ambientOsc.stop();
            ambientOsc.disconnect();
            ambientOsc = null;
        }
        if (ambientOsc2) {
            ambientOsc2.stop();
            ambientOsc2.disconnect();
            ambientOsc2 = null;
        }
        if (ambientGain) {
            ambientGain.disconnect();
            ambientGain = null;
        }
    }

    function playShortBeep(freq = 600, type = 'sine', duration = 0.08, volume = 0.05) {
        if (!isSoundOn) return;
        initAudio();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    }

    // Toggle logic
    soundToggleBtn.addEventListener('click', () => {
        isSoundOn = !isSoundOn;
        if (isSoundOn) {
            soundToggleBtn.classList.add('active');
            soundIcon.className = "fa-solid fa-volume-high";
            soundLabel.textContent = "AUDIO ON";
            startAmbientHum();
            playShortBeep(700, 'sine', 0.12, 0.08);
        } else {
            soundToggleBtn.classList.remove('active');
            soundIcon.className = "fa-solid fa-volume-xmark";
            soundLabel.textContent = "AUDIO OFF";
            stopAmbientHum();
        }
    });

    // Sound effect on standard hoverable items
    const hoverables = document.querySelectorAll('.cyber-btn, .hotspot, .augment-card, .cyber-slider, .cyber-nav a');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (isSoundOn) {
                playShortBeep(800, 'sine', 0.04, 0.02);
            }
        });
        el.addEventListener('click', () => {
            if (isSoundOn) {
                playShortBeep(1200, 'triangle', 0.08, 0.05);
            }
        });
    });


    // ==========================================
    // 3. CYBORG BLUEPRINT HOTSPOTS CONFIGURATOR
    // ==========================================
    const hotspots = document.querySelectorAll('.hotspot');
    const detailsPanel = document.getElementById('hotspot-details');
    const detailsTitle = document.getElementById('hotspot-title');
    const detailsTag = document.getElementById('hotspot-tag');
    const detailsDesc = document.getElementById('hotspot-desc');
    const statsBox = document.getElementById('hotspot-stats-box');
    
    const statCompat = document.getElementById('hotspot-stat-compat');
    const statPower = document.getElementById('hotspot-stat-power');
    const statLatency = document.getElementById('hotspot-stat-latency');

    const augmentData = {
        cerebral: {
            title: "CEREBRAL LINK MODULE v4",
            tag: "NEURAL COGNITION / OVERCLOCKING",
            desc: "Bypasses standard biological glial cells to stream data overlays straight into the prefrontal cortex. Doubles reading comprehension speed and improves focus under adrenaline spikes.",
            compat: "98.4%",
            power: "0.45W",
            latency: "< 0.05ms"
        },
        ocular: {
            title: "RETINAL HUD EYE IMPLANT",
            tag: "VISUAL OVERLAY / SPECTRAL SCAN",
            desc: "An artificial rod/cone optic interface with thermal tracking, bullet trajectory calculation, digital magnification (100x), and sub-millisecond night vision mapping.",
            compat: "92.1%",
            power: "1.20W",
            latency: "< 0.25ms"
        },
        synapse: {
            title: "SYNAPTIC ROUTER MATRIX",
            tag: "SPINAL DATA BUS",
            desc: "Gold-plated artificial synapses wrapping the spinal column. Boosts sensory transduction rate, letting the central nervous system dodge impulses instantly.",
            compat: "95.6%",
            power: "0.15W",
            latency: "0.01ms"
        },
        subdermal: {
            title: "GRAPHENE ARMOR PLATING",
            tag: "SUBDERMAL COMPOSITE LAYER",
            desc: "A carbon mesh woven directly under the dermis. Relies on impact polymerization to shock-absorb sudden pressures from blunt objects, heat, or energy rounds.",
            compat: "89.3%",
            power: "0.00W",
            latency: "0.00ms"
        },
        bionic: {
            title: "MYOELECTRIC TITANIUM ARM",
            tag: "ACTUATOR SYSTEM PROSTHESIS",
            desc: "Hydraulic-assisted prosthetics built with a grade-5 titanium frame and fiber-bundle servos. Capable of executing 4.5 tons of lifting torque without chassis fatigue.",
            compat: "91.8%",
            power: "4.80W",
            latency: "1.20ms"
        }
    };

    hotspots.forEach(hs => {
        hs.addEventListener('click', () => {
            // Deactivate all hotspots
            hotspots.forEach(h => h.classList.remove('active'));
            
            // Activate current
            hs.classList.add('active');

            const augKey = hs.getAttribute('data-augment');
            const data = augmentData[augKey];

            if (data) {
                detailsTitle.textContent = data.title;
                detailsTag.textContent = data.tag;
                detailsDesc.textContent = data.desc;
                
                statCompat.textContent = data.compat;
                statPower.textContent = data.power;
                statLatency.textContent = data.latency;

                statsBox.style.display = 'block';

                // Play custom sci-fi scan sound
                if (isSoundOn) {
                    playShortBeep(600, 'triangle', 0.1, 0.05);
                    setTimeout(() => {
                        playShortBeep(900, 'sine', 0.15, 0.03);
                    }, 80);
                }
            }
        });
    });


    // ==========================================
    // 4. NEURAL SIGNAL CALIBRATION GRAPH (CANVAS)
    // ==========================================
    const canvas = document.getElementById('waveform-canvas');
    const ctx = canvas.getContext('2d');

    const pulseSlider = document.getElementById('sync-pulse-slider');
    const ampSlider = document.getElementById('sync-amp-slider');
    const freqSlider = document.getElementById('sync-freq-slider');

    const pulseVal = document.getElementById('sync-pulse-val');
    const ampVal = document.getElementById('sync-amp-val');
    const freqVal = document.getElementById('sync-freq-val');

    const visualSyncPct = document.getElementById('v-sync-pct');
    const visualBandwidth = document.getElementById('v-bandwidth');
    const visualTemp = document.getElementById('v-temp');

    let animationId = null;
    let waveOffset = 0;

    // Update text labels
    function updateSliderLabels() {
        pulseVal.textContent = `${pulseSlider.value} Hz`;
        ampVal.textContent = `${(ampSlider.value / 100).toFixed(2)} V`;
        freqVal.textContent = `${(freqSlider.value / 10).toFixed(1)} GHz`;

        // Calculate sync metrics dynamically
        const pulse = parseInt(pulseSlider.value);
        const amp = parseFloat(ampSlider.value);
        const freq = parseFloat(freqSlider.value);

        // Fictional formula for synapse sync
        const syncPercent = Math.min(100, Math.round(75 + (pulse / 300) * 10 + (amp / 100) * 10 + (freq / 100) * 5));
        visualSyncPct.textContent = `${syncPercent}%`;

        // Bandwidth
        const bw = ((pulse * freq) / 180).toFixed(2);
        visualBandwidth.textContent = `${bw} Gb/s`;

        // Thermals
        const temp = 36.5 + (pulse / 300) * 2.5 + (amp / 100) * 4.0;
        if (temp > 41) {
            visualTemp.textContent = `CRITICAL (${temp.toFixed(1)}°C)`;
            visualTemp.className = "v-stat-value text-danger";
            // Shake the screen if sound/extreme values
            if (isSoundOn) playShortBeep(120, 'sine', 0.05, 0.02);
        } else if (temp > 38.5) {
            visualTemp.textContent = `WARNING (${temp.toFixed(1)}°C)`;
            visualTemp.className = "v-stat-value text-warning";
        } else {
            visualTemp.textContent = `NORMAL (${temp.toFixed(1)}°C)`;
            visualTemp.className = "v-stat-value text-safe";
        }
    }

    // Trigger update on sliders input
    [pulseSlider, ampSlider, freqSlider].forEach(slider => {
        slider.addEventListener('input', () => {
            updateSliderLabels();
            if (isSoundOn) {
                // Modulate ambient hum frequency slightly with slides
                if (ambientOsc) {
                    const newFreq = 44 + (pulseSlider.value - 120) * 0.05;
                    ambientOsc.frequency.setValueAtTime(newFreq, audioCtx.currentTime);
                }
            }
        });
    });

    // Draw function
    function drawWaveform() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const width = canvas.width;
        const height = canvas.height;
        const centerY = height / 2;

        const pulse = parseInt(pulseSlider.value);
        const amp = parseFloat(ampSlider.value);
        const freq = parseFloat(freqSlider.value);

        // Draw HUD background grid inside canvas
        ctx.strokeStyle = 'rgba(0, 243, 255, 0.02)';
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += 30) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        for (let y = 0; y < height; y += 30) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // Draw sine wave paths (complex combined wave representing neural stream)
        ctx.beginPath();
        ctx.lineWidth = 2.5;

        // Create gradient
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, '#00f3ff');
        grad.addColorStop(0.5, '#d300ff');
        grad.addColorStop(1, '#ff3366');
        ctx.strokeStyle = grad;

        // Draw wave lines
        for (let x = 0; x < width; x++) {
            const rad1 = (x * (freq / 120)) + waveOffset;
            const rad2 = (x * (pulse / 400)) - waveOffset * 0.5;

            // Combined harmonics
            const y1 = Math.sin(rad1) * amp * 0.7;
            const y2 = Math.cos(rad2) * amp * 0.3;

            const y = centerY + y1 + y2;

            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0, 243, 255, 0.5)';
        ctx.stroke();
        ctx.shadowBlur = 0; // reset

        // Draw center reference line
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.moveTo(0, centerY);
        ctx.lineTo(width, centerY);
        ctx.stroke();
        ctx.setLineDash([]); // reset

        // Increment wave offset for animation
        waveOffset += 0.05 + (pulse / 2000);

        animationId = requestAnimationFrame(drawWaveform);
    }

    // Start drawing waveform
    drawWaveform();
    updateSliderLabels();

    // Optimize Button Event
    const optimizeBtn = document.getElementById('optimize-btn');
    optimizeBtn.addEventListener('click', () => {
        // Flash canvas to simulate calibration
        ctx.fillStyle = 'rgba(0, 243, 255, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        showToast("SIGNAL OPTIMIZATION RUNNING", "Calibrating synaptic coherence loops...");

        if (isSoundOn) {
            playShortBeep(300, 'sawtooth', 0.2, 0.07);
            setTimeout(() => playShortBeep(600, 'sawtooth', 0.2, 0.07), 100);
            setTimeout(() => playShortBeep(900, 'sine', 0.3, 0.05), 200);
        }

        // Auto calibrate values towards optimal levels
        let step = 0;
        const interval = setInterval(() => {
            if (step < 10) {
                pulseSlider.value = Math.round(parseInt(pulseSlider.value) + (180 - parseInt(pulseSlider.value)) * 0.3);
                ampSlider.value = Math.round(parseInt(ampSlider.value) + (85 - parseInt(ampSlider.value)) * 0.3);
                freqSlider.value = Math.round(parseInt(freqSlider.value) + (65 - parseInt(freqSlider.value)) * 0.3);
                updateSliderLabels();
                step++;
            } else {
                clearInterval(interval);
                showToast("OPTIMIZATION COMPLETE", "Synapse link efficiency at 97.4% coherence.");
            }
        }, 100);
    });

    // Reset Sliders
    document.getElementById('reset-sliders-btn').addEventListener('click', () => {
        pulseSlider.value = 120;
        ampSlider.value = 50;
        freqSlider.value = 45;
        updateSliderLabels();
        showToast("MATRIX RESET", "Calibration sliders reverted to factory defaults.");
    });


    // ==========================================
    // 5. TOAST NOTIFICATION UTILITY
    // ==========================================
    const toast = document.getElementById('cyber-toast');
    const toastMsg = document.getElementById('toast-message');
    const toastTitle = toast.querySelector('.toast-title');

    function showToast(title, message) {
        toastTitle.textContent = title;
        toastMsg.textContent = message;
        toast.classList.remove('hidden');
        
        // Brief timeout to trigger animate class
        setTimeout(() => {
            toast.classList.add('show');
        }, 20);

        // Hide after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 300);
        }, 3000);
    }

    // Install catalog item triggers toast
    const installBtns = document.querySelectorAll('.install-btn');
    installBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const augmentName = btn.getAttribute('data-augment-name');
            showToast("AUGMENT CALIBRATED", `${augmentName} integrated. Run calibration to tune sync logs.`);
            
            // Audio effect for installation
            if (isSoundOn) {
                playShortBeep(523.25, 'sine', 0.1, 0.05); // Note C
                setTimeout(() => playShortBeep(659.25, 'sine', 0.1, 0.05), 100); // Note E
                setTimeout(() => playShortBeep(783.99, 'sine', 0.15, 0.05), 200); // Note G
                setTimeout(() => playShortBeep(1046.50, 'sine', 0.25, 0.04), 300); // Note C octave
            }
        });
    });


    // ==========================================
    // 6. INTERACTIVE SHELL/TERMINAL SIMULATOR
    // ==========================================
    const termScreen = document.getElementById('terminal-screen');
    const termInput = document.getElementById('terminal-input');

    // Keep terminal focused on click anywhere on terminal body
    termScreen.addEventListener('click', () => {
        termInput.focus();
    });

    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = termInput.value.trim().toLowerCase();
            termInput.value = '';

            if (cmd) {
                handleTerminalCommand(cmd);
            }
        }
    });

    function printTermLine(text, cssClass = "") {
        const line = document.createElement('div');
        line.className = `term-line ${cssClass}`;
        line.textContent = text;
        
        // Insert before the input row
        const inputRow = termScreen.querySelector('.input-row');
        termScreen.insertBefore(line, inputRow);
        termScreen.scrollTop = termScreen.scrollHeight;
    }

    function handleTerminalCommand(cmd) {
        // Output prompt echo
        printTermLine(`> ${cmd}`, "text-white");

        const args = cmd.split(' ');
        const baseCmd = args[0];

        switch (baseCmd) {
            case 'help':
                printTermLine("Available Terminal Bypass Directives:", "text-yellow");
                printTermLine("  status     - Scan hardware biomechanical core logs.");
                printTermLine("  calibrate  - Force synchronous matrix re-calibration.");
                printTermLine("  sound      - Toggle synth hum [on/off].");
                printTermLine("  overload   - Overclock systems into extreme overdrive.");
                printTermLine("  clear      - Wipe console session files.");
                break;

            case 'status':
                printTermLine("INITIALIZING CORE SCAN...", "text-cyan");
                setTimeout(() => {
                    printTermLine("  [OK] CEREBRAL OVERLINK SYNAPSES ACTUATING.");
                    printTermLine("  [OK] OCULAR HEADS-UP DISPLAY RECEPTORS CALIBRATED.");
                    printTermLine("  [OK] SUBDERMAL ARMOR BULLET METRICS SECURED.");
                    printTermLine("  [OK] SPINAL DATA ROUTER SYNC STATUS: COHERENT.");
                    printTermLine("CORE STATUS SECURE - SYSTEM HEALTH AT 99.8%", "text-yellow");
                }, 300);
                break;

            case 'calibrate':
                printTermLine("INITIALIZING REMOTE TUNING SEQUENCER...", "text-cyan");
                setTimeout(() => {
                    pulseSlider.value = 180;
                    ampSlider.value = 85;
                    freqSlider.value = 65;
                    updateSliderLabels();
                    printTermLine("SYSTEMS COMPLETED CALIBRATION IN 184ms.", "text-cyan");
                    showToast("TERMINAL CALIBRATED", "Calibration arrays tuned by terminal bypass.");
                }, 400);
                break;

            case 'sound':
                if (args[1] === 'on') {
                    if (!isSoundOn) soundToggleBtn.click();
                    printTermLine("SYNTH HUM ONLINE.", "text-cyan");
                } else if (args[1] === 'off') {
                    if (isSoundOn) soundToggleBtn.click();
                    printTermLine("SYNTH HUM OFFLINE.");
                } else {
                    printTermLine("Usage: sound [on/off]. Current state: " + (isSoundOn ? "on" : "off"));
                }
                break;

            case 'overload':
                printTermLine("WARNING: OVERCLOCKING SAFETY CONTROLS DETACHED...", "text-red");
                printTermLine("OVERLOADING MATRIX INDUCTORS...", "text-red");

                document.body.classList.add('hazard-mode');
                document.getElementById('hazard-overlay').style.display = 'block';

                // Peak parameters
                pulseSlider.value = 300;
                ampSlider.value = 100;
                freqSlider.value = 100;
                updateSliderLabels();

                if (isSoundOn) {
                    playShortBeep(100, 'sawtooth', 0.5, 0.1);
                    setTimeout(() => playShortBeep(150, 'sawtooth', 0.5, 0.1), 200);
                    setTimeout(() => playShortBeep(200, 'sawtooth', 1.0, 0.15), 400);
                }

                showToast("SYSTEM OVERLOAD STATUS", "Neural heat core parameters exceeded. Hazard alarm triggered!");

                setTimeout(() => {
                    printTermLine("OVERLOAD THRESHOLD STABILIZED. FAULT RECOVERED.", "text-cyan");
                    document.body.classList.remove('hazard-mode');
                    showToast("CORE RECOVERED", "Core safety limiters restored.");
                }, 6000);
                break;

            case 'clear':
                const lines = termScreen.querySelectorAll('.term-line');
                lines.forEach(l => l.remove());
                break;

            default:
                printTermLine(`Bypass Error: Directive '${cmd}' is unrecognized. Type 'help' for manuals.`, "text-red");
                break;
        }
    }


    // ==========================================
    // 7. REAL-TIME HUD TELEMETRY UPDATE (BIOMETRICS)
    // ==========================================
    const heartVal = document.getElementById('telemetry-heart');
    const heartBar = document.querySelector('.heart-bar');
    const pingMsVal = document.getElementById('ping-ms');
    const networkDot = document.querySelector('.status-indicator-dot');

    function simulateLiveTelemetry() {
        // Heart BPM fluctuation (68 - 78)
        let bpm = 70 + Math.floor(Math.sin(Date.now() / 4000) * 5) + Math.floor(Math.random() * 3);
        if (document.body.classList.contains('hazard-mode')) {
            bpm += 50; // Heart races during overload!
        }
        heartVal.textContent = `${bpm} BPM`;
        heartBar.style.width = `${Math.min(100, (bpm / 150) * 100)}%`;

        // Ping network fluctuations
        const ping = 35 + Math.floor(Math.random() * 15);
        pingMsVal.textContent = `${ping}ms`;

        // Network blink speed adjusts based on connection health
        if (Math.random() > 0.85) {
            networkDot.classList.remove('blinking');
            setTimeout(() => networkDot.classList.add('blinking'), 100);
        }

        setTimeout(simulateLiveTelemetry, 1500);
    }

    simulateLiveTelemetry();
});
