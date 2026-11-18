import { HorizontalProbabilities } from "./chart.jsx";

export default function AnalysisDetail({ analysis, onClose }) {
  let input = {};
  let result = {};
  try {
    const savedInput = analysis.input ?? analysis.input_json;
    input =
      typeof savedInput === "string"
        ? JSON.parse(savedInput)
        : savedInput || {};
  } catch {
    input = {};
  }
  try {
    const savedResult = analysis.result ?? analysis.result_json;
    result =
      typeof savedResult === "string"
        ? JSON.parse(savedResult)
        : savedResult || {};
  } catch {
    result = {};
  }
  const prediction = result.prediction || {};
  const probability =
    analysis.probability == null ? null : Number(analysis.probability) * 100;
  return (
    <div
      className="detail-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Analysis details"
    >
      <section className="detail-card">
        <div className="panel-head">
          <div>
            <p className="eyebrow">SAVED ANALYSIS #{analysis.id}</p>
            <h2>{analysis.domain}</h2>
            <p className="muted">
              {new Date(analysis.created_at).toLocaleString()}
            </p>
          </div>
          <button className="account-button" onClick={onClose} type="button">
            Close
          </button>
        </div>
        <div className="detail-summary">
          <div>
            <span>Prediction</span>
            <strong>
              {prediction.failure_type || analysis.prediction || "—"}
            </strong>
          </div>
          <div>
            <span>Probability</span>
            <strong>
              {probability == null ? "—" : `${probability.toFixed(2)}%`}
            </strong>
          </div>
        </div>
        {Object.keys(prediction.class_probabilities || result.probability || {})
          .length > 0 && (
          <div className="prob-chart">
            <h3>Saved class probabilities</h3>
            <HorizontalProbabilities
              probabilities={
                prediction.class_probabilities || result.probability || {}
              }
            />
          </div>
        )}
        <h3>Recorded inputs</h3>
        <pre className="detail-json">{JSON.stringify(input, null, 2)}</pre>
      </section>
    </div>
  );
}
