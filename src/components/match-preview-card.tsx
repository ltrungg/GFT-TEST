export function MatchPreviewCard({ compact = false }: { compact?: boolean }) {
  return (
    <article className={`match-card${compact ? " match-card-compact" : ""}`}>
      <div className="match-card-topline">
        <div>
          <p className="muted-label">Top candidate</p>
          <h2>Nguyen Minh Anh</h2>
          <p className="muted-copy">Frontend Developer - 2.5 years</p>
        </div>
        <div className="score-wrap">
          <div className="score-ring score-ring-91">
            <span>91%</span>
          </div>
          <span className="score-caption">Excellent match</span>
        </div>
      </div>

      <div className="chip-row">
        <span className="skill-chip skill-chip-good">+ React</span>
        <span className="skill-chip skill-chip-good">+ Next.js</span>
        <span className="skill-chip skill-chip-good">+ TypeScript</span>
        <span className="skill-chip skill-chip-gap">- PostgreSQL</span>
      </div>

      {!compact && (
        <div className="meter-list">
          <div className="meter-item">
            <div className="meter-label"><span>Required skills</span><strong>36 / 40</strong></div>
            <div className="meter"><span style={{ width: "90%" }} /></div>
          </div>
          <div className="meter-item">
            <div className="meter-label"><span>Experience</span><strong>13 / 15</strong></div>
            <div className="meter"><span style={{ width: "86%" }} /></div>
          </div>
          <div className="meter-item">
            <div className="meter-label"><span>Domain evidence</span><strong>15 / 15</strong></div>
            <div className="meter"><span style={{ width: "100%" }} /></div>
          </div>
        </div>
      )}
    </article>
  );
}
