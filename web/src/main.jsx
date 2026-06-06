import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bell, Leaf, LineChart, Mic, Moon, Send, Sprout, Sun, Upload, X } from 'lucide-react';
import './styles.css';

const marketRows = [
  { crop: 'Tomato', mandi: 'Pune', today: 'Rs 24/kg', week: 'Rs 19/kg', signal: 'Sell early' },
  { crop: 'Onion', mandi: 'Lasalgaon', today: 'Rs 31/kg', week: 'Rs 34/kg', signal: 'Hold grade-A' },
  { crop: 'Cotton', mandi: 'Akola', today: 'Rs 72/kg', week: 'Rs 71/kg', signal: 'Stable' },
];

const advisories = [
  'Split nitrogen dose after irrigation for wheat in vegetative stage.',
  'Scout tomato leaves for early blight after cloudy weather.',
  'Compare two nearby mandis before selling onion stock this week.',
];

function buildReply(question) {
  const text = question.toLowerCase();

  if (/(yellow|spot|leaf|leaves|disease|pest|wilting|fungus|blight)/.test(text)) {
    return 'For leaf spots or yellowing, upload a clear crop photo first. Until diagnosis, remove badly affected leaves, avoid overhead watering, and check if the issue is spreading after humid weather.';
  }

  if (/(sell|price|market|mandi|rate|onion|tomato|cotton)/.test(text)) {
    return 'For selling decisions, compare today price with the 7-day signal. If the crop can be stored safely, sell in two lots instead of all at once; if quality is dropping, sell the weaker lot first.';
  }

  if (/(fertilizer|fertiliser|nitrogen|npk|soil|urea|dap|ph)/.test(text)) {
    return 'For fertilizer planning, use soil-test values first. If nitrogen is low, apply in split doses after irrigation; avoid a heavy one-time dose because it can waste input and stress roots.';
  }

  if (/(water|irrigation|rain|weather|dry|heat)/.test(text)) {
    return 'For water stress, check soil moisture 3-4 inches below the surface. Prioritize irrigation during flowering and fruiting, and mulch around plants if hot winds are drying the topsoil.';
  }

  if (/(yield|harvest|production|acre)/.test(text)) {
    return 'For yield improvement, track crop stage, NDVI-like greenness, soil nutrition, and irrigation gaps. Share crop age and last fertilizer date so the advisory can be more specific.';
  }

  return 'Tell me the crop, crop stage, district, and what changed in the last 7 days. I can then suggest whether this looks like disease, nutrient stress, water stress, or a market decision.';
}

function analyzeImage(file) {
  const name = file.name.toLowerCase();

  if (/(leaf|spot|yellow|disease|blight)/.test(name)) {
    return 'Image received. This looks like a leaf-stress case from the file context. Check both sides of the leaf, isolate affected plants if possible, and avoid spraying until disease is confirmed.';
  }

  if (/(tomato|cotton|onion|wheat|rice|paddy)/.test(name)) {
    return 'Crop image received. I can use this for visual triage; for a stronger diagnosis, capture one close-up leaf photo and one whole-plant photo in daylight.';
  }

  return 'Crop image uploaded. For best disease detection, use a sharp daylight image with the affected leaf filling most of the frame.';
}

function readStoredTheme() {
  try {
    return window.localStorage?.getItem('krishiai-theme') || 'light';
  } catch {
    return 'light';
  }
}

function storeTheme(theme) {
  try {
    window.localStorage?.setItem('krishiai-theme', theme);
  } catch {
    // Some embedded browsers block storage; the in-session toggle still works.
  }
}

function App() {
  const [message, setMessage] = useState('');
  const [theme, setTheme] = useState(readStoredTheme);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageName, setImageName] = useState('');
  const [imageAdvice, setImageAdvice] = useState('');
  const [voiceStatus, setVoiceStatus] = useState('idle');
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const [chat, setChat] = useState([
    { role: 'farmer', text: 'My tomato leaves have yellow spots. What should I do?' },
    {
      role: 'ai',
      text: 'Upload a clear leaf photo, avoid immediate spraying, and check for early blight after recent humidity.',
    },
  ]);

  const profile = useMemo(
    () => ({
      name: 'Suresh Patil',
      place: 'Wardha, Maharashtra',
      crop: 'Tomato and cotton',
      language: 'Marathi',
    }),
    []
  );

  useEffect(() => {
    storeTheme(theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'));
  }

  function sendMessage(event) {
    event.preventDefault();
    const cleanMessage = message.trim();
    if (!cleanMessage) {
      return;
    }

    setChat((items) => [
      ...items,
      { role: 'farmer', text: cleanMessage },
      { role: 'ai', text: buildReply(cleanMessage) },
    ]);
    setMessage('');
  }

  function uploadCropPhoto() {
    fileInputRef.current?.click();
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      setImageAdvice('Please select a crop image file such as JPG, PNG, or WebP.');
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    const previewUrl = URL.createObjectURL(file);
    const advice = analyzeImage(file);
    setImagePreview(previewUrl);
    setImageName(file.name);
    setImageAdvice(advice);
    setChat((items) => [
      ...items,
      { role: 'farmer', text: `Uploaded crop image: ${file.name}` },
      { role: 'ai', text: advice },
    ]);
  }

  function clearImage() {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview(null);
    setImageName('');
    setImageAdvice('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceStatus('unsupported');
      setChat((items) => [
        ...items,
        {
          role: 'ai',
          text: 'Voice input is not supported in this browser. Type your question here, or try Chrome or Edge with microphone permission enabled.',
        },
      ]);
      return;
    }

    if (recognitionRef.current && voiceStatus === 'listening') {
      recognitionRef.current.stop();
      setVoiceStatus('idle');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognitionRef.current = recognition;
    setVoiceStatus('listening');

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(' ');
      setMessage(transcript);
    };

    recognition.onerror = () => {
      setVoiceStatus('error');
      setChat((items) => [
        ...items,
        {
          role: 'ai',
          text: 'I could not access the microphone. Check browser microphone permission, then press the mic button again.',
        },
      ]);
    };

    recognition.onend = () => {
      setVoiceStatus('idle');
    };

    recognition.start();
  }

  return (
    <main className="shell" data-theme={theme}>
      <aside className="sidebar">
        <div className="brand">
          <Sprout size={28} />
          <span>KrishiAI</span>
        </div>
        <nav>
          <a className="active" href="#advisory">
            <Leaf size={18} /> Advisory
          </a>
          <a href="#market">
            <LineChart size={18} /> Market
          </a>
          <a href="#alerts">
            <Bell size={18} /> Alerts
          </a>
        </nav>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Farmer profile</p>
            <h1>{profile.name}</h1>
            <p>{profile.place} - {profile.crop} - {profile.language}</p>
          </div>
          <input
            ref={fileInputRef}
            className="visually-hidden"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          <div className="topbar-actions">
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-pressed={theme === 'dark'}>
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              {theme === 'light' ? 'Dark mode' : 'Light mode'}
            </button>
            <button type="button" onClick={uploadCropPhoto}>
              <Upload size={18} /> Upload crop photo
            </button>
          </div>
        </header>

        <section className="grid">
          <article className="panel chat-panel" id="advisory">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Multilingual advisor</p>
                <h2>Voice and text guidance</h2>
              </div>
              <button
                className={`icon-button ${voiceStatus === 'listening' ? 'recording' : ''}`}
                type="button"
                aria-label="Record voice note"
                onClick={startVoiceInput}
                title={voiceStatus === 'listening' ? 'Listening...' : 'Record voice note'}
              >
                <Mic size={18} />
              </button>
            </div>

            {voiceStatus !== 'idle' && (
              <p className={`status-line ${voiceStatus}`}>
                {voiceStatus === 'listening'
                  ? 'Listening... speak your question, then press send.'
                  : voiceStatus === 'unsupported'
                    ? 'Voice input is unavailable in this browser.'
                    : 'Microphone access failed. Check permission and try again.'}
              </p>
            )}

            <div className="chat-log">
              {chat.map((item, index) => (
                <div className={`bubble ${item.role}`} key={`${item.role}-${index}`}>
                  {item.text}
                </div>
              ))}
            </div>

            <form className="composer" onSubmit={sendMessage}>
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Ask in Hindi, Marathi, Telugu..."
              />
              <button className="icon-button primary" type="submit" aria-label="Send message">
                <Send size={18} />
              </button>
            </form>
          </article>

          <article className="panel image-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Crop image</p>
                <h2>Photo triage</h2>
              </div>
              {imagePreview && (
                <button className="icon-button" type="button" aria-label="Remove crop image" onClick={clearImage}>
                  <X size={18} />
                </button>
              )}
            </div>
            {imagePreview ? (
              <div className="image-review">
                <img src={imagePreview} alt={`Uploaded crop: ${imageName}`} />
                <div>
                  <strong>{imageName}</strong>
                  <p>{imageAdvice}</p>
                </div>
              </div>
            ) : (
              <button className="upload-drop" type="button" onClick={uploadCropPhoto}>
                <Upload size={22} />
                <span>Select a crop image for disease or stress triage</span>
              </button>
            )}
          </article>

          <article className="panel" id="market">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Market intelligence</p>
                <h2>7-day mandi signals</h2>
              </div>
            </div>
            <div className="table">
              {marketRows.map((row) => (
                <div className="table-row" key={`${row.crop}-${row.mandi}`}>
                  <div>
                    <strong>{row.crop}</strong>
                    <span>{row.mandi}</span>
                  </div>
                  <span>{row.today}</span>
                  <span>{row.week}</span>
                  <em>{row.signal}</em>
                </div>
              ))}
            </div>
          </article>

          <article className="panel" id="alerts">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Field alerts</p>
                <h2>Priority actions</h2>
              </div>
            </div>
            <ul className="advisory-list">
              {advisories.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
