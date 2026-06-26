import { useState, useEffect, useRef } from "react";

// =========================================================================
// OPENWEATHERMAP API CONFIGURATION
// Paste your OpenWeatherMap API Key here to hardcode it:
// =========================================================================
const HARDCODED_API_KEY = "";

// Default productivity tips database
const ADVICE_TIPS = [
  "Your mind is for having ideas, not holding them. Get them down onto your notepad.",
  "Focus on being productive instead of busy. Eliminate distractions.",
  "Try the 2-Minute Rule: If a task takes less than two minutes, do it immediately.",
  "Deep Work: Block out 90 minutes of distraction-free time to make major progress.",
  "Eat the frog: Tackle your hardest, most critical task first thing in the morning.",
  "Break large, intimidating projects down into small, bite-sized tasks.",
  "Limit multitasking. Focus on one thing at a time to increase efficiency by up to 40%.",
  "Take regular breaks. The Pomodoro technique (25 min work, 5 min break) keeps you fresh.",
  "Done is better than perfect. Launch, learn, and iterate.",
  "Set clear boundaries for your workday to avoid burnout and maintain high performance."
];

// Mock weather conditions for demo/simulation mode
const MOCK_WEATHER_DATA = {
  london: {
    name: "London",
    sys: { country: "GB" },
    main: { temp: 15, feels_like: 14, temp_min: 12, temp_max: 18, humidity: 82 },
    wind: { speed: 4.1 },
    weather: [{ main: "Clouds", description: "overcast clouds" }]
  },
  tokyo: {
    name: "Tokyo",
    sys: { country: "JP" },
    main: { temp: 26, feels_like: 28, temp_min: 24, temp_max: 29, humidity: 65 },
    wind: { speed: 2.5 },
    weather: [{ main: "Clear", description: "clear sky" }]
  },
  newyork: {
    name: "New York",
    sys: { country: "US" },
    main: { temp: 18, feels_like: 17, temp_min: 15, temp_max: 20, humidity: 90 },
    wind: { speed: 6.2 },
    weather: [{ main: "Rain", description: "moderate rain" }]
  }
};

// Weather Presets for instant simulation toggling
const WEATHER_PRESETS = [
  { key: "Clear", name: "Sunny / Clear", temp: 28, desc: "clear sky", humidity: 45, wind: 3.2 },
  { key: "Clouds", name: "Overcast / Clouds", temp: 16, desc: "scattered clouds", humidity: 75, wind: 2.8 },
  { key: "Rain", name: "Rainy / Stormy", temp: 11, desc: "heavy rain showers", humidity: 95, wind: 5.4 }
];

export default function Home() {
  // App Mount State
  const [isMounted, setIsMounted] = useState(false);

  // Weather States
  const [searchQuery, setSearchQuery] = useState("Tokyo");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [tempUnit, setTempUnit] = useState("C"); // 'C' or 'F'
  const [userApiKey, setUserApiKey] = useState("");
  const [isApiKeyPanelOpen, setIsApiKeyPanelOpen] = useState(false);

  // Simulation/Demo Mode State
  const [demoMode, setDemoMode] = useState(true); // Default to true so it works out-of-the-box
  const [activePreset, setActivePreset] = useState("Clear");

  // Notepad States
  const [noteContent, setNoteContent] = useState("");
  const [noteSavedStatus, setNoteSavedStatus] = useState("Saved"); // 'Saved', 'Saving...', 'Unsaved'

  // Task Manager States
  const [tasks, setTasks] = useState([
    { id: 1, text: "Explore the live dashboard animations", completed: false },
    { id: 2, text: "Try simulation mode for different weather styles", completed: true },
    { id: 3, text: "Configure OWM API key for live meteorological data", completed: false }
  ]);
  const [newTaskText, setNewTaskText] = useState("");

  // Smart Advice Box States
  const [adviceIndex, setAdviceIndex] = useState(0);
  const [adviceTransitioning, setAdviceTransitioning] = useState(false);

  // Timer Ref for notepad autosave debounce
  const autosaveTimerRef = useRef(null);

  // Mount logic (avoid SSR hydration mismatch)
  useEffect(() => {
    setIsMounted(true);
    // Load local storage values
    const storedTasks = localStorage.getItem("dashboard_tasks");
    const storedNotes = localStorage.getItem("dashboard_notes");
    const storedApiKey = localStorage.getItem("dashboard_user_apikey");
    const storedDemoMode = localStorage.getItem("dashboard_demomode");

    if (storedTasks) setTasks(JSON.parse(storedTasks));
    if (storedNotes) setNoteContent(storedNotes);
    if (storedApiKey) setUserApiKey(storedApiKey);
    if (storedDemoMode !== null) setDemoMode(storedDemoMode === "true");

    // Initialize Advice randomly
    setAdviceIndex(Math.floor(Math.random() * ADVICE_TIPS.length));
  }, []);

  // Sync tasks to localstorage
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("dashboard_tasks", JSON.stringify(tasks));
    }
  }, [tasks, isMounted]);

  // Handle weather fetch (Live API or Demo mode fallback)
  const fetchWeather = async (targetCity = searchQuery) => {
    if (!targetCity.trim()) return;

    setLoading(true);
    setError(null);

    const apiKeyToUse = HARDCODED_API_KEY || userApiKey || "";

    if (demoMode || !apiKeyToUse) {
      // Simulation or Mock Fallback mode
      setTimeout(() => {
        const normalized = targetCity.toLowerCase().replace(/\s+/g, "");
        if (MOCK_WEATHER_DATA[normalized]) {
          const mockData = MOCK_WEATHER_DATA[normalized];
          setWeather(mockData);
          setActivePreset(mockData.weather[0].main);
        } else {
          // If not in pre-defined mocks, generate random weather but styled after active preset
          const generated = {
            name: targetCity.charAt(0).toUpperCase() + targetCity.slice(1),
            sys: { country: "SIM" },
            main: { temp: 20, feels_like: 19, temp_min: 15, temp_max: 23, humidity: 70 },
            wind: { speed: 3.5 },
            weather: [{ main: activePreset, description: `simulated ${activePreset.toLowerCase()} weather` }]
          };
          setWeather(generated);
        }
        setLoading(false);
        if (!apiKeyToUse && !demoMode) {
          setError("Using simulation mode. Add an API Key in the settings for real-time data.");
        }
      }, 500);
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(targetCity)}&appid=${apiKeyToUse}&units=metric`
      );
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found. Please double check the spelling.");
        } else if (response.status === 401) {
          throw new Error("Invalid API Key. Please verify your OpenWeatherMap credentials.");
        } else {
          throw new Error(`Weather fetch failed (Status: ${response.status})`);
        }
      }
      const data = await response.json();
      setWeather(data);
      // Synchronize the active preset for visual effects
      const cond = data.weather[0].main;
      if (["Clear", "Clouds", "Rain"].includes(cond)) {
        setActivePreset(cond);
      } else {
        // Fallbacks for other states (e.g. Snow -> Clouds)
        if (cond === "Snow" || cond === "Mist" || cond === "Fog" || cond === "Haze" || cond === "Drizzle") {
          setActivePreset("Clouds");
        } else if (cond === "Thunderstorm") {
          setActivePreset("Rain");
        } else {
          setActivePreset("Clear");
        }
      }
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather on mount / demoMode toggle / preset toggle
  useEffect(() => {
    if (isMounted) {
      if (demoMode) {
        const preset = WEATHER_PRESETS.find(p => p.key === activePreset) || WEATHER_PRESETS[0];
        setWeather({
          name: `Simulated City`,
          sys: { country: "DEMO" },
          main: {
            temp: preset.temp,
            feels_like: preset.temp - 1,
            temp_min: preset.temp - 4,
            temp_max: preset.temp + 3,
            humidity: preset.humidity
          },
          wind: { speed: preset.wind },
          weather: [{ main: preset.key, description: preset.desc }]
        });
      } else {
        fetchWeather();
      }
    }
  }, [demoMode, activePreset, isMounted]);

  // Notepad Autosave logic
  const handleNoteChange = (e) => {
    const val = e.target.value;
    setNoteContent(val);
    setNoteSavedStatus("Unsaved");

    if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);

    setNoteSavedStatus("Saving...");
    autosaveTimerRef.current = setTimeout(() => {
      localStorage.setItem("dashboard_notes", val);
      setNoteSavedStatus("Saved");
    }, 1000);
  };

  // Task operations
  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const newTask = {
      id: Date.now(),
      text: newTaskText.trim(),
      completed: false
    };
    setTasks(prev => [newTask, ...prev]);
    setNewTaskText("");
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  // Smart Advice Rotation
  const rotateAdvice = () => {
    setAdviceTransitioning(true);
    setTimeout(() => {
      setAdviceIndex(prev => {
        let next = Math.floor(Math.random() * ADVICE_TIPS.length);
        while (next === prev && ADVICE_TIPS.length > 1) {
          next = Math.floor(Math.random() * ADVICE_TIPS.length);
        }
        return next;
      });
      setAdviceTransitioning(false);
    }, 300);
  };

  // API Key operations from UI Settings
  const saveApiKey = (key) => {
    setUserApiKey(key);
    localStorage.setItem("dashboard_user_apikey", key);
    setError(null);
  };

  // Convert celsius to fahrenheit if necessary
  const formatTemp = (tempC) => {
    if (tempUnit === "F") {
      return `${Math.round((tempC * 9) / 5 + 32)}°F`;
    }
    return `${Math.round(tempC)}°C`;
  };

  // Weather Condition Theme configuration
  const getWeatherTheme = () => {
    switch (activePreset) {
      case "Clear":
        return {
          bgGradient: "from-amber-600/10 via-indigo-950/20 to-slate-950",
          blob1: "bg-amber-500/15 shadow-[0_0_100px_rgba(245,158,11,0.15)]",
          blob2: "bg-orange-500/10 shadow-[0_0_100px_rgba(249,115,22,0.1)]",
          cardBorder: "border-amber-500/20",
          textHighlight: "text-amber-400",
          accentBg: "bg-amber-500",
          hoverAccent: "hover:border-amber-500/40"
        };
      case "Clouds":
        return {
          bgGradient: "from-blue-500/10 via-slate-900/40 to-slate-950",
          blob1: "bg-sky-400/10 shadow-[0_0_100px_rgba(56,189,248,0.1)]",
          blob2: "bg-indigo-500/5 shadow-[0_0_100px_rgba(99,102,241,0.05)]",
          cardBorder: "border-sky-500/20",
          textHighlight: "text-sky-300",
          accentBg: "bg-sky-400",
          hoverAccent: "hover:border-sky-500/40"
        };
      case "Rain":
        return {
          bgGradient: "from-indigo-600/15 via-cyan-950/10 to-slate-950",
          blob1: "bg-indigo-600/15 shadow-[0_0_100px_rgba(79,70,229,0.15)]",
          blob2: "bg-cyan-500/10 shadow-[0_0_100px_rgba(6,182,212,0.1)]",
          cardBorder: "border-indigo-500/20",
          textHighlight: "text-indigo-400",
          accentBg: "bg-indigo-500",
          hoverAccent: "hover:border-indigo-500/40"
        };
      default:
        return {
          bgGradient: "from-indigo-500/10 via-purple-950/10 to-slate-950",
          blob1: "bg-indigo-500/10",
          blob2: "bg-purple-500/10",
          cardBorder: "border-slate-800",
          textHighlight: "text-indigo-400",
          accentBg: "bg-indigo-500",
          hoverAccent: "hover:border-indigo-500/40"
        };
    }
  };

  const theme = getWeatherTheme();

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-[#070b13] flex items-center justify-center text-slate-400 font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
          <span className="text-sm font-medium tracking-widest text-slate-500">INITIATING CONSOLE...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans transition-colors duration-1000 overflow-hidden relative pb-10`}>
      {/* Background Ambience Blobs */}
      <div className={`absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 ${theme.blob1}`} />
      <div className={`absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 ${theme.blob2}`} />

      {/* Global CSS Style tag for Custom SVG Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes drift {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
        @keyframes raindrop {
          0% { transform: translateY(-4px) scaleY(0.8); opacity: 0; }
          30% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(18px) scaleY(1.3); opacity: 0; }
        }
        @keyframes tipFade {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />

      {/* Top Header Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-8 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${theme.accentBg} animate-pulse`} />
            <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
              CosmoDash <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 uppercase tracking-widest ml-1.5 border border-white/10">v2.1</span>
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium tracking-wide">
            Real-Time Weather Intelligence & Task Console
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3 relative z-20">
          {/* Temperature Unit Switcher */}
          <div className="flex items-center bg-white/5 border border-white/10 rounded-lg p-0.5">
            <button
              onClick={() => setTempUnit("C")}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${tempUnit === "C" ? "bg-white/10 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"}`}
            >
              °C
            </button>
            <button
              onClick={() => setTempUnit("F")}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${tempUnit === "F" ? "bg-white/10 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"}`}
            >
              °F
            </button>
          </div>

          {/* OWM Api Key Config Toggle */}
          <button
            onClick={() => setIsApiKeyPanelOpen(!isApiKeyPanelOpen)}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 active:scale-95 transition-all rounded-lg text-slate-300"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
            API Setup
          </button>

          {/* Simulation Toggle */}
          <button
            onClick={() => {
              const nextDemo = !demoMode;
              setDemoMode(nextDemo);
              localStorage.setItem("dashboard_demomode", String(nextDemo));
              setError(null);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border rounded-lg active:scale-95 transition-all ${
              demoMode
                ? "bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20"
                : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${demoMode ? "bg-amber-400" : "bg-slate-500"}`} />
            {demoMode ? "Demo Mode Active" : "Live API Active"}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 mt-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* API Key Modal/Settings Dropdown */}
        {isApiKeyPanelOpen && (
          <div className="col-span-12 bg-slate-900/80 backdrop-blur-md border border-white/10 p-5 rounded-2xl animate-[tipFade_0.2s_ease-out]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                OpenWeatherMap API Configuration
              </h3>
              <button
                onClick={() => setIsApiKeyPanelOpen(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-4 max-w-2xl leading-relaxed">
              To fetch live weather conditions, generate a free API key at{" "}
              <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline hover:text-indigo-300">
                openweathermap.org
              </a>{" "}
              and paste it below. Alternatively, keep "Demo Mode" active to simulate conditions locally.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
              <input
                type="password"
                placeholder="Paste OpenWeatherMap API Key here..."
                value={userApiKey}
                onChange={(e) => saveApiKey(e.target.value)}
                className="flex-1 text-sm bg-[#060a12] border border-white/10 focus:border-indigo-500/80 focus:ring-4 focus:ring-indigo-500/10 rounded-xl px-4 py-2.5 outline-none font-mono text-slate-200 placeholder:text-slate-600 transition-all"
              />
              <button
                onClick={() => {
                  setIsApiKeyPanelOpen(false);
                  if (userApiKey && demoMode) {
                    setDemoMode(false);
                  }
                  fetchWeather();
                }}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-medium text-xs rounded-xl tracking-wider uppercase transition-all shadow-lg shadow-indigo-600/20 shrink-0"
              >
                Save and Connect
              </button>
            </div>
            {HARDCODED_API_KEY && (
              <p className="text-[10px] text-emerald-500 mt-2 font-mono">
                ✓ System detected a hardcoded key in index.jsx.
              </p>
            )}
          </div>
        )}

        {/* LEFT COLUMN: WEATHER INTERFACE */}
        <section className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          {/* Weather Widget */}
          <div className={`bg-slate-900/60 backdrop-blur-xl border ${theme.cardBorder} p-6 rounded-2xl shadow-2xl relative transition-all duration-1000 ${theme.hoverAccent}`}>
            
            {/* Search and Demo Options */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchWeather();
              }}
              className="flex gap-2 mb-6"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search city (e.g. Tokyo, London)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm bg-slate-950/80 border border-white/5 focus:border-white/20 focus:ring-2 focus:ring-indigo-500/20 rounded-xl pl-10 pr-4 py-3 outline-none text-slate-200 placeholder:text-slate-500 transition-all"
                />
                <svg className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-4 bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 text-white text-xs font-semibold rounded-xl tracking-wider transition-all disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  "GO"
                )}
              </button>
            </form>

            {/* Error Message */}
            {error && (
              <div className="mb-5 bg-red-950/20 border border-red-800/30 text-red-400 p-3.5 rounded-xl text-xs flex items-start gap-2.5 animate-[tipFade_0.2s_ease-out]">
                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <span className="font-semibold">Weather Error</span>
                  <p className="mt-0.5 text-red-300/80 leading-relaxed">{error}</p>
                </div>
              </div>
            )}

            {/* Weather Output */}
            {weather ? (
              <div className="flex flex-col items-center text-center py-4">
                {/* Simulated/Live Badge */}
                <div className="mb-3">
                  <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ${
                    weather.sys.country === "DEMO"
                      ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      : "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                  }`}>
                    {weather.sys.country === "DEMO" ? "SIMULATION MODE" : `LIVE • ${weather.sys.country}`}
                  </span>
                </div>

                {/* Animated SVGs */}
                <div className="h-28 flex items-center justify-center my-2">
                  {activePreset === "Clear" && (
                    <svg className="w-24 h-24 text-amber-400 filter drop-shadow-[0_0_15px_rgba(245,158,11,0.5)] animate-[spin_24s_linear_infinite]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <circle cx={12} cy={12} r={5} fill="currentColor" className="text-amber-500" />
                      <line x1={12} y1={1} x2={12} y2={3} strokeLinecap="round" />
                      <line x1={12} y1={21} x2={12} y2={23} strokeLinecap="round" />
                      <line x1={4.22} y1={4.22} x2={5.64} y2={5.64} strokeLinecap="round" />
                      <line x1={18.36} y1={18.36} x2={19.78} y2={19.78} strokeLinecap="round" />
                      <line x1={1} y1={12} x2={3} y2={12} strokeLinecap="round" />
                      <line x1={21} y1={12} x2={23} y2={12} strokeLinecap="round" />
                      <line x1={4.22} y1={19.78} x2={5.64} y2={18.36} strokeLinecap="round" />
                      <line x1={18.36} y1={5.64} x2={19.78} y2={4.22} strokeLinecap="round" />
                    </svg>
                  )}

                  {activePreset === "Clouds" && (
                    <div className="relative w-28 h-24 flex items-center justify-center">
                      <svg className="absolute w-16 h-16 text-slate-400 opacity-60 animate-[drift_8s_ease-in-out_infinite]" style={{ top: '6px', left: '0px' }} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                      </svg>
                      <svg className="absolute w-20 h-20 text-slate-200 filter drop-shadow-[0_6px_10px_rgba(255,255,255,0.08)] animate-[float_4.5s_ease-in-out_infinite]" style={{ top: '12px', right: '4px' }} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                      </svg>
                    </div>
                  )}

                  {activePreset === "Rain" && (
                    <div className="relative w-28 h-24 flex flex-col items-center justify-center">
                      <svg className="w-20 h-20 text-slate-400 filter drop-shadow-[0_6px_8px_rgba(0,0,0,0.3)] animate-[float_5s_ease-in-out_infinite]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                      </svg>
                      <div className="absolute top-[48px] left-[20px] right-[20px] flex justify-between px-3">
                        <div className="w-[2px] h-3.5 bg-cyan-400 rounded-full animate-[raindrop_1.2s_infinite_linear]" style={{ animationDelay: '0s' }} />
                        <div className="w-[2px] h-3.5 bg-cyan-400 rounded-full animate-[raindrop_1.2s_infinite_linear]" style={{ animationDelay: '0.3s' }} />
                        <div className="w-[2px] h-3.5 bg-cyan-400 rounded-full animate-[raindrop_1.2s_infinite_linear]" style={{ animationDelay: '0.6s' }} />
                        <div className="w-[2px] h-3.5 bg-cyan-400 rounded-full animate-[raindrop_1.2s_infinite_linear]" style={{ animationDelay: '0.9s' }} />
                      </div>
                    </div>
                  )}
                </div>

                {/* City Details */}
                <h2 className="text-2xl font-bold text-white tracking-tight mt-3">{weather.name}</h2>
                <div className="text-4xl font-extrabold text-white tracking-tighter mt-1">
                  {formatTemp(weather.main.temp)}
                </div>
                <div className={`text-sm font-semibold capitalize tracking-wide mt-1.5 ${theme.textHighlight}`}>
                  {weather.weather[0].description}
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-3 gap-2.5 w-full mt-6 pt-6 border-t border-white/5 text-center">
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Feels Like</span>
                    <span className="text-sm font-semibold text-slate-300 mt-1 block">
                      {formatTemp(weather.main.feels_like)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Humidity</span>
                    <span className="text-sm font-semibold text-slate-300 mt-1 block">
                      {weather.main.humidity}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Wind</span>
                    <span className="text-sm font-semibold text-slate-300 mt-1 block">
                      {weather.wind.speed} m/s
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center">
                <svg className="w-12 h-12 text-slate-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
                <p className="text-sm text-slate-400 font-medium">No Weather Data Loaded</p>
                <p className="text-xs text-slate-500 mt-1">Enter a city above to search real-time data.</p>
              </div>
            )}
          </div>

          {/* Quick Simulation Selectors (only visible when in demoMode) */}
          {demoMode && (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-5 rounded-2xl">
              <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-ping" />
                Simulation Control Panel
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {WEATHER_PRESETS.map((preset) => {
                  const isActive = activePreset === preset.key;
                  return (
                    <button
                      key={preset.key}
                      onClick={() => setActivePreset(preset.key)}
                      className={`px-3 py-2.5 rounded-xl border text-[11px] font-bold tracking-wide uppercase transition-all active:scale-95 ${
                        isActive
                          ? "bg-white/10 border-white/20 text-white shadow-lg"
                          : "bg-slate-950/40 border-white/5 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {preset.key}
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] text-slate-500 mt-3 text-center italic leading-relaxed">
                Click a preset to quickly toggle layouts, SVG weather animations, and backdrops.
              </p>
            </div>
          )}
        </section>

        {/* RIGHT COLUMN: NOTEPAD, TASKS, ADVICE */}
        <section className="col-span-12 lg:col-span-7 flex flex-col gap-6">
          
          {/* Main Notepad Section */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/5 p-6 rounded-2xl shadow-2xl relative flex flex-col group hover:border-white/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Scratch Notepad
              </h3>
              
              {/* AutoSave Status Badge */}
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${
                  noteSavedStatus === "Saved" ? "bg-emerald-500" : noteSavedStatus === "Saving..." ? "bg-amber-400 animate-pulse" : "bg-red-400"
                }`} />
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  {noteSavedStatus}
                </span>
              </div>
            </div>

            <textarea
              value={noteContent}
              onChange={handleNoteChange}
              placeholder="Start drafting notes or thoughts here... (autosaves in background)"
              className="w-full min-h-[120px] max-h-[220px] text-sm bg-slate-950/60 border border-white/5 focus:border-white/10 focus:ring-1 focus:ring-white/10 rounded-xl p-4 outline-none text-slate-200 placeholder:text-slate-600 font-sans resize-y leading-relaxed transition-all"
            />
          </div>

          {/* Task Manager Checklist */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/5 p-6 rounded-2xl shadow-2xl flex flex-col group hover:border-white/10 transition-all duration-300">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Tactical Checklist
            </h3>

            {/* Task Add Form */}
            <form onSubmit={addTask} className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Log a new assignment..."
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                className="flex-1 text-sm bg-slate-950/60 border border-white/5 focus:border-white/10 focus:ring-1 focus:ring-white/10 rounded-xl px-4 py-2.5 outline-none text-slate-200 placeholder:text-slate-600 transition-all"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-white/5 hover:bg-white/10 active:scale-95 text-white text-xs font-semibold rounded-xl tracking-wider transition-all border border-white/10 uppercase shrink-0"
              >
                Add
              </button>
            </form>

            {/* Task List items */}
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {tasks.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-white/5 rounded-xl bg-slate-950/20">
                  <svg className="w-8 h-8 text-slate-600 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p className="text-xs text-slate-500 font-medium">All clear! No pending items.</p>
                </div>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                      task.completed
                        ? "bg-slate-950/20 border-white/5 opacity-55"
                        : "bg-slate-950/40 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`w-5 h-5 flex items-center justify-center rounded-md border transition-all shrink-0 ${
                          task.completed
                            ? "bg-indigo-600 border-indigo-500 text-white"
                            : "border-white/20 hover:border-white/30"
                        }`}
                      >
                        {task.completed && (
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                      <span className={`text-sm break-words leading-tight ${task.completed ? "line-through text-slate-500" : "text-slate-200"}`}>
                        {task.text}
                      </span>
                    </div>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="p-1 text-slate-500 hover:text-red-400 transition-colors ml-2 shrink-0"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Smart Advice Box */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/5 p-5 rounded-2xl shadow-2xl relative flex flex-col sm:flex-row items-center sm:items-start gap-4 hover:border-white/10 transition-all duration-300 overflow-hidden">
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-indigo-400 shrink-0">
              <svg className="w-5 h-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            
            <div className="flex-1 text-center sm:text-left min-w-0">
              <h4 className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                Console Smart Advice
              </h4>
              <p
                className={`text-sm text-slate-300 font-medium italic leading-relaxed mt-1 font-serif select-none ${
                  adviceTransitioning ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
                } transition-all duration-300`}
              >
                "{ADVICE_TIPS[adviceIndex]}"
              </p>
            </div>

            <button
              onClick={rotateAdvice}
              className="p-2 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-400 hover:text-white rounded-xl active:scale-95 transition-all shrink-0 self-center"
              title="Next Tip"
            >
              <svg className={`w-4 h-4 ${adviceTransitioning ? "animate-spin" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 15.07M11.35 9L15 9V5" />
              </svg>
            </button>
          </div>
        </section>

      </main>

      {/* Page Footer */}
      <footer className="relative z-10 w-full text-center text-[10px] text-slate-600 font-medium tracking-widest uppercase mt-12 pb-4">
        Steady focus yields steady progress • {new Date().getFullYear()} COSMODASH
      </footer>
    </div>
  );
}