import './SuccessMetrics.css';

// "How I'd measure success": the metrics I would track once a product is live, each tied to a decision.
// These are plans, never results, and the intro line says so.
const SuccessMetrics = ({ id, className = '', title = 'How I’d measure success', intro, items }) => (
  <section id={id} className={`sm ${className}`}>
    <p className="sm-label">Success metrics</p>
    <h2>{title}</h2>
    {intro && <p className="sm-intro">{intro}</p>}
    <div className="sm-table" role="table" aria-label="Success metrics I would track">
      <div className="sm-row sm-head" role="row">
        <span role="columnheader">Metric</span>
        <span role="columnheader">What I’d measure</span>
        <span role="columnheader">Why it matters</span>
      </div>
      {items.map((m, i) => (
        <div className="sm-row" role="row" key={m.metric}>
          <span role="cell" className="sm-metric">
            <i>0{i + 1}</i>
            {m.metric}
          </span>
          <span role="cell" className="sm-what">{m.what}</span>
          <span role="cell" className="sm-why">{m.why}</span>
        </div>
      ))}
    </div>
  </section>
);

export default SuccessMetrics;
