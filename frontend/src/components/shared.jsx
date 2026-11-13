export function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function Topbar({
  user,
  onDashboard,
  onAnalyze,
  onHistory,
  onLogout,
  active,
}) {
  return (
    <header className="topbar">
      <button className="brand-btn" onClick={onDashboard}>
        <span className="brand-mark small">AI</span>
        <span>
          <strong>Failure Intelligence</strong>
          <small>Decision support</small>
        </span>
      </button>
      <nav>
        <button
          className={active === "dashboard" ? "active" : ""}
          onClick={onDashboard}
        >
          Dashboard
        </button>
        <button
          className={active === "analyze" ? "active" : ""}
          onClick={onAnalyze}
        >
          New analysis
        </button>
        <button
          className={active === "history" ? "active" : ""}
          onClick={onHistory}
        >
          History
        </button>
      </nav>
      <div className="account">
        <span>{user?.full_name}</span>
        <button onClick={onLogout}>Log out</button>
      </div>
    </header>
  );
}

export function Stat({ title, value, detail }) {
  return (
    <div className="stat-card">
      <span>{title}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}

export function HistoryRow({ item, detailed = false, onOpen }) {
  return (
    <button
      className={`history-row history-row-button ${detailed ? "detailed" : ""}`}
      onClick={() => onOpen?.(item.id)}
      type="button"
    >
      <div className="history-icon">{item.domain.slice(0, 1)}</div>
      <div className="history-main">
        <strong>{item.domain}</strong>
        <span>{item.prediction || "Analysis completed"}</span>
        {detailed && (
          <small>{new Date(item.created_at).toLocaleString()}</small>
        )}
      </div>
      <div className="history-risk">
        <strong>
          {item.probability == null
            ? "—"
            : `${(item.probability * 100).toFixed(1)}%`}
        </strong>
        <small>
          {detailed
            ? new Date(item.created_at).toLocaleDateString()
            : "predicted probability"}
        </small>
      </div>
    </button>
  );
}

export function ChartPanel({ title, eyebrow, description, children }) {
  return (
    <section className="panel chart-panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
      </div>
      {description && <p className="chart-description">{description}</p>}
      {children}
    </section>
  );
}

export function Empty({ text }) {
  return (
    <div className="empty">
      <span>◎</span>
      <p>{text}</p>
    </div>
  );
}
