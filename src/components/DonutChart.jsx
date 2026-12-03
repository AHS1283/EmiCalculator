const RADIUS = 60;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Ring showing how the total payment splits between principal and interest
export default function DonutChart({ principal, interest }) {
  const total = principal + interest;
  const principalShare = principal / total;
  const interestPercent = Math.round((interest / total) * 100);

  return (
    <div className="donut">
      <svg viewBox="0 0 160 160" role="img" aria-label={`Interest is ${interestPercent}% of total payment`}>
        <circle className="donut-interest" cx="80" cy="80" r={RADIUS} />
        <circle
          className="donut-principal"
          cx="80" cy="80" r={RADIUS}
          strokeDasharray={`${principalShare * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          transform="rotate(-90 80 80)"
        />
      </svg>
      <div className="donut-center">
        <strong>{interestPercent}%</strong>
        <span>interest</span>
      </div>
    </div>
  );
}
