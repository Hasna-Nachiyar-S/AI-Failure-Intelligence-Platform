import { Empty } from "./components/Shared";

export function DonutChart({ data, labelKey, valueKey }) {
  const total = data.reduce(
    (sum, item) => sum + Number(item[valueKey] || 0),
    0,
  );
  if (!total) return <Empty text="No chart data yet." />;
  const colors = [
    "#315efb",
    "#17a673",
    "#f59e0b",
    "#8b5cf6",
    "#ef476f",
    "#0ea5e9",
  ];
  let start = 0;
  const stops = data.map((item, index) => {
    const end = start + (Number(item[valueKey] || 0) / total) * 100;
    const stop = `${colors[index % colors.length]} ${start}% ${end}%`;
    start = end;
    return stop;
  });
  return (
    <div className="donut-wrap">
      <div
        className="donut"
        style={{ background: `conic-gradient(${stops.join(", ")})` }}
      >
        <div className="donut-hole">
          <strong>{total}</strong>
          <span>analyses</span>
        </div>
      </div>
      <div className="chart-legend">
        {data.map((item, index) => (
          <div key={item[labelKey]}>
            <i style={{ background: colors[index % colors.length] }} />
            <span>{item[labelKey]}</span>
            <b>{item[valueKey]}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BarChart({ data, labelKey, valueKey }) {
  if (!data.length) return <Empty text="No chart data yet." />;
  const max = Math.max(...data.map((item) => Number(item[valueKey] || 0)), 1);
  return (
    <div className="bar-chart">
      {data.map((item) => (
        <div className="bar-item" key={item[labelKey]}>
          <div className="bar-label">
            <span>{item[labelKey]}</span>
            <b>{item[valueKey]}</b>
          </div>
          <div className="bar-track">
            <i
              style={{ width: `${(Number(item[valueKey] || 0) / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function LineChart({ data, labelKey, valueKey, percent = false }) {
  if (!data.length) return <Empty text="No chart data yet." />;
  const values = data.map(
    (item) => Number(item[valueKey] || 0) * (percent ? 100 : 1),
  );
  const max = Math.max(...values, 1),
    min = Math.min(...values, 0),
    width = 600,
    height = 220,
    pad = 28,
    range = max - min || 1;
  const points = values.map((value, index) => ({
    x: pad + (index * (width - pad * 2)) / Math.max(data.length - 1, 1),
    y: height - pad - ((value - min) / range) * (height - pad * 2),
  }));
  return (
    <div className="line-chart">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Probability trend chart"
      >
        <line
          x1={pad}
          y1={height - pad}
          x2={width - pad}
          y2={height - pad}
          className="chart-axis"
        />
        <polyline
          points={points.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          className="chart-line"
        />
        {points.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="4"
            className="chart-dot"
          />
        ))}
      </svg>
      <div className="line-labels">
        {data.map((item, index) => (
          <span key={index}>{item[labelKey]}</span>
        ))}
      </div>
      <div className="line-range">
        <span>{percent ? `${max.toFixed(0)}%` : max.toFixed(0)}</span>
        <span>{percent ? `${min.toFixed(0)}%` : min.toFixed(0)}</span>
      </div>
    </div>
  );
}

export function HorizontalProbabilities({ probabilities }) {
  const entries = Object.entries(probabilities);
  if (!entries.length)
    return <Empty text="No class probabilities available." />;
  const max = Math.max(...entries.map(([, value]) => Number(value)), 1);
  return (
    <div className="horizontal-probs">
      {entries.map(([label, value]) => (
        <div key={label}>
          <div className="prob-head">
            <span>{label}</span>
            <b>{(Number(value) * 100).toFixed(2)}%</b>
          </div>
          <div className="prob-track">
            <i style={{ width: `${(Number(value) / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
