
import { useState, useEffect } from "react";
import axios from "axios";
import {
  ShieldCheck,
  LayoutDashboard,
  Search,
  History,
  Newspaper,
  Sparkles,
  ArrowRight,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Trash2,
  Activity,
  ShieldAlert
} from "lucide-react";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

function App() {
  const [news, setNews] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    real: 0,
    fake: 0
  });
  const [activeTab, setActiveTab] = useState("analyzer");

  // Load analysis history
  const loadHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/history`);

      const records = response.data.history.map((item) => ({
        id: item.id,
        text: item.news_text,
        prediction: item.prediction,
        score: item.score,
        date: new Date(item.created_at).toLocaleString()
      }));

      setHistory(records);
    } catch (error) {
      console.error("History loading failed:", error);
    }
  };

  // Load dashboard statistics
  const loadStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/stats`);
      setStats(response.data.statistics);
    } catch (error) {
      console.error("Statistics loading failed:", error);
    }
  };

  // Delete history record
  const deleteHistoryRecord = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/history/${id}`);

      await loadHistory();
      await loadStats();

      alert("Analysis record deleted successfully!");
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Unable to delete this record.");
    }
  };

  // Load data when component starts
  useEffect(() => {
    loadHistory();
    loadStats();
  }, []);

  // Analyze news
  const analyzeNews = async () => {
    if (!news.trim()) {
      setError("Please enter a news article first.");
      return;
    }

    const startTime = Date.now();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post(
        `${API_URL}/api/predict`,
        { text: news },
        { headers: { "Content-Type": "application/json" } }
      );

      const prediction = response.data;

      // Refresh history and statistics
      await Promise.all([
        loadHistory(),
        loadStats()
      ]);

      // Keep scanner animation visible for at least 2 seconds
      const elapsed = Date.now() - startTime;
      const remainingTime = Math.max(0, 2000 - elapsed);

      await new Promise(resolve =>
        setTimeout(resolve, remainingTime)
      );

      setResult(prediction);

    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Unable to connect to the detection server. Check whether Flask is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Clear analyzer
  const clearAnalyzer = () => {
    setNews("");
    setResult(null);
    setError("");
    setLoading(false);
  };

  // Prediction and dashboard calculations
  const isReal =
    result?.prediction?.toLowerCase() === "real";

  const realPercent =
    stats.total > 0
      ? Math.round((stats.real / stats.total) * 100)
      : 0;

  const fakePercent =
    stats.total > 0
      ? Math.round((stats.fake / stats.total) * 100)
      : 0;

  return (
    <div className="app-shell">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={27} />
          </div>
          <div>
            <h2>VERISCOPE AI</h2>
            <span>AI NEWS INTELLIGENCE</span>
          </div>
        </div>

        <div className="menu-label">WORKSPACE</div>

        <button
          className={`nav-item ${activeTab === "analyzer" ? "active" : ""}`}
          onClick={() => setActiveTab("analyzer")}
        >
          <LayoutDashboard size={19} />
          Dashboard
        </button>

        <button
          className={`nav-item ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          <History size={19} />
          Analysis History
        </button>

        <button
          className={`nav-item ${activeTab === "admin" ? "active" : ""}`}
          onClick={() => setActiveTab("admin")}
        >
          <ShieldCheck size={19} />
          Admin Dashboard
        </button>

        <div className="sidebar-bottom">
          <div className="sidebar-info">
            <Sparkles size={20} />
            <p>Powered by Machine Learning and NLP technology.</p>
          </div>

          <div className="user-profile">
            <div className="avatar">AI</div>
            <div>
              <strong>News Intelligence</strong>
              <span>Detection System</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace /</span>
            <strong>
              {activeTab === "analyzer"
                ? "News Analyzer"
                : activeTab === "history"
                  ? "Analysis History"
                  : "Admin Dashboard"}
            </strong>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            AI SYSTEM ACTIVE
          </div>
        </header>

        {activeTab === "analyzer" ? (
          <>
            <section className="welcome-section">
              <div>
                <div className="eyebrow">
                  <Sparkles size={15} />
                  INTELLIGENT NEWS VERIFICATION
                </div>

                <h1>
                  Separate facts from <span>fiction.</span>
                </h1>

                <p>
                  Analyze news content using machine learning and
                  discover patterns associated with misinformation.
                </p>
              </div>

              <div className="welcome-icon">
                <ShieldCheck size={58} />
              </div>
            </section>

            <section className="stats-grid">

              <div className="stat-card">
                <div className="stat-icon blue">
                  <Activity />
                </div>
                <div>
                  <span>MODEL STATUS</span>
                  <h3>Operational</h3>
                  <small>ML engine loaded</small>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon purple">
                  <Newspaper />
                </div>
                <div>
                  <span>TOTAL ANALYSES</span>
                  <h3>{stats.total}</h3>
                  <small>Stored analyses</small>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">
                  <ShieldCheck />
                </div>
                <div>
                  <span>REAL / FAKE ANALYSES</span>
                  <h3>{stats.real} / {stats.fake}</h3>
                  <small>Real / Fake classification counts</small>
                </div>
              </div>

            </section>

            <section className="analyzer-card">

              <div className="card-heading">
                <div>
                  <div className="heading-icon">
                    <Search size={20} />
                  </div>
                  <div>
                    <h2>Analyze News Content</h2>
                    <p>Paste a headline or complete news article below.</p>
                  </div>
                </div>

                <span className="live-badge">LIVE ANALYSIS</span>
              </div>

              <textarea
                value={news}
                onChange={(e) => setNews(e.target.value)}
                placeholder="Paste your news article or headline here...

Example: The government announced a new policy today..."
              />

              <div className="input-footer">
                <span>{news.length} characters</span>

                <button className="clear-btn" onClick={clearAnalyzer}>
                  <Trash2 size={15} /> Clear
                </button>
              </div>

              {error && (
                <div className="error-message">
                  <AlertTriangle size={18} />
                  {error}
                </div>
              )}

              <button
                className="analyze-btn"
                onClick={analyzeNews}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Analyzing News...
                  </>
                ) : (
                  "Analyze News"
                )}
              </button>

              {loading && (
                <div className="ai-scanner" role="status" aria-live="polite">

                  <div className="scanner-visual">
                    <div className="scanner-ring ring-one"></div>
                    <div className="scanner-ring ring-two"></div>
                    <div className="scanner-ring ring-three"></div>
                    <div className="scanner-sweep"></div>

                    <div className="scanner-center">
                      <ShieldCheck size={38} />
                    </div>

                    <span className="scanner-dot dot-one"></span>
                    <span className="scanner-dot dot-two"></span>
                    <span className="scanner-dot dot-three"></span>
                  </div>

                  <div className="scanner-message">
                    <h3>AI IS ANALYZING NEWS</h3>
                    <p>Scanning content patterns and linguistic signals...</p>

                    <div className="scanner-progress">
                      <span></span>
                    </div>

                    <small>
                      PLEASE WAIT · PROCESSING WITH MACHINE LEARNING
                    </small>
                  </div>

                </div>
              )}

              {result && (
                <div className={`result-panel ${isReal ? "real" : "fake"}`}>

                  <div className="result-heading">
                    {isReal ? (
                      <CheckCircle2 size={28} />
                    ) : (
                      <ShieldAlert size={28} />
                    )}

                    <div>
                      <span>MODEL PREDICTION</span>
                      <h2>{result.prediction}</h2>
                    </div>
                  </div>

                  <div className="result-score">
                    <div>
                      <span>Model strength score</span>
                      <strong>{result.score}%</strong>
                    </div>

                    <div className="score-track">
                      <div
                        className="score-fill"
                        style={{ width: `${result.score}%` }}
                      />
                    </div>
                  </div>

                  <p className="result-note">
                    This is an uncalibrated model strength score, not a
                    verified probability or proof of authenticity.
                    Always verify important claims with reliable sources.
                  </p>

                </div>
              )}

            </section>

            <div className="disclaimer">
              <AlertTriangle size={16} />
              AI predictions are indicative only. This tool does not
              independently verify news or establish factual truth.
            </div>
          </>
        ) : activeTab === "history" ? (

          <section className="analyzer-card history-section">

            <div className="card-heading">
              <div>
                <div className="heading-icon">
                  <History size={20} />
                </div>
                <div>
                  <h2>Analysis History</h2>
                  <p>Saved analysis records retrieved from the database.</p>
                </div>
              </div>
            </div>

            {history.length === 0 ? (

              <div className="empty-state">
                <History size={45} />
                <h3>No analysis yet</h3>
                <p>Your recent news checks will appear here.</p>

                <button
                  className="analyze-btn"
                  onClick={() => setActiveTab("analyzer")}
                >
                  Start Analyzing <ArrowRight size={18} />
                </button>
              </div>

            ) : (

              <div className="history-list">
                {history.map((item) => (
                  <div className="history-item" key={item.id}>

                    <div>
                      <strong>{item.prediction}</strong>
                      <p>{item.text.slice(0, 150)}...</p>
                      <small>{item.date}</small>
                    </div>

                    <div className="history-actions">
                      <span>{item.score}%</span>

                      <button
                        className="history-delete"
                        onClick={() => deleteHistoryRecord(item.id)}
                      >
                        Delete
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            )}

          </section>

        ) : (

          <section className="admin-page">

            <div className="admin-heading">
              <div>
                <div className="eyebrow">
                  <Sparkles size={15} />
                  SYSTEM OVERVIEW
                </div>

                <h1>Admin Dashboard</h1>

                <p>
                  Monitor news analysis and machine learning
                  predictions from your database.
                </p>
              </div>

              <button
                className="admin-refresh"
                onClick={() => {
                  loadHistory();
                  loadStats();
                }}
              >
                <Activity size={16} />
                Refresh Data
              </button>
            </div>

            <div className="admin-stats-grid">

              <div className="admin-stat-card">
                <div className="stat-icon blue">
                  <Newspaper />
                </div>
                <div>
                  <span>TOTAL ANALYSES</span>
                  <h2>{stats.total}</h2>
                  <small>Database records</small>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="stat-icon green">
                  <CheckCircle2 />
                </div>
                <div>
                  <span>REAL NEWS</span>
                  <h2>{stats.real}</h2>
                  <small>{realPercent}% of predictions</small>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="stat-icon purple">
                  <ShieldAlert />
                </div>
                <div>
                  <span>FAKE NEWS</span>
                  <h2>{stats.fake}</h2>
                  <small>{fakePercent}% of predictions</small>
                </div>
              </div>

            </div>

            <div className="admin-panel">

              <div className="admin-panel-heading">
                <div>
                  <h2>Prediction Distribution</h2>
                  <p>Real vs Fake classification statistics</p>
                </div>
              </div>

              <div className="distribution-item">
                <div className="distribution-label">
                  <span>Real News</span>
                  <strong>{stats.real} ({realPercent}%)</strong>
                </div>

                <div className="distribution-track">
                  <div
                    className="distribution-fill real-fill"
                    style={{ width: `${realPercent}%` }}
                  />
                </div>
              </div>

              <div className="distribution-item">
                <div className="distribution-label">
                  <span>Fake News</span>
                  <strong>{stats.fake} ({fakePercent}%)</strong>
                </div>

                <div className="distribution-track">
                  <div
                    className="distribution-fill fake-fill"
                    style={{ width: `${fakePercent}%` }}
                  />
                </div>
              </div>

              <p className="admin-note">
                Statistics represent model predictions,
                not independently verified news classifications.
              </p>

            </div>

            <div className="admin-panel">

              <div className="admin-panel-heading">
                <div>
                  <h2>Recent Analysis Records</h2>
                  <p>Latest records available from the database</p>
                </div>

                <button
                  className="admin-refresh"
                  onClick={() => setActiveTab("history")}
                >
                  View All
                </button>
              </div>

              {history.length === 0 ? (

                <div className="empty-state">
                  <History size={35} />
                  <h3>No records available</h3>
                  <p>Analyze news to populate this section.</p>
                </div>

              ) : (

                <div className="history-list">
                  {history.slice(0, 5).map((item) => (
                    <div className="history-item" key={item.id}>

                      <div>
                        <strong>{item.prediction}</strong>
                        <p>{item.text.slice(0, 150)}...</p>
                        <small>{item.date}</small>
                      </div>

                      <span>{item.score}%</span>

                    </div>
                  ))}
                </div>

              )}

            </div>

          </section>
        )}

        <footer>
          <span>VERISCOPE AI</span>
          <span>FAKE NEWS DETECTION SYSTEM · MACHINE LEARNING PROJECT</span>
        </footer>

      </main>
    </div>
  );
}

export default App;
