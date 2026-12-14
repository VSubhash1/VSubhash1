interface ProjectVisualProps {
  visualType: 'mask-rcnn' | 'bert-intent' | 'interview-ai';
}

export function ProjectVisual({ visualType }: ProjectVisualProps) {
  if (visualType === 'mask-rcnn') {
    return (
      <div className="prow-frame" aria-label="Mask R-CNN architecture and metrics overview">
        <div className="prow-frame-bar">
          <span className="dot-r" />
          <span className="dot-y" />
          <span className="dot-g" />
          <span className="frame-url">mask-rcnn · pennfudanped · docker</span>
        </div>
        <div style={{ padding: '22px', background: '#fff' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '10px',
              marginBottom: '18px',
            }}
          >
            {[
              { label: 'Mean IoU', value: '85%', bg: '#f6cf57' },
              { label: 'False Positives', value: '-18%', bg: '#9ad8c8' },
              { label: 'GPU Inference', value: '~12 FPS', bg: '#b9a5f5' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  border: '1.5px solid #1e1d1a',
                  borderRadius: '10px',
                  padding: '12px',
                  background: stat.bg,
                }}
              >
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '10.5px', textTransform: 'uppercase' }}>
                  {stat.label}
                </div>
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', fontWeight: 700, marginTop: '4px' }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              border: '1.5px solid #1e1d1a',
              borderRadius: '12px',
              padding: '16px',
              background: '#f8f4ee',
            }}
          >
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', color: '#6f6b63', marginBottom: '12px' }}>
              DETECTION &amp; SEGMENTATION PIPELINE
            </div>
            <svg viewBox="0 0 420 128" width="100%" role="img" aria-label="Mask R-CNN bounding box and mask schematic">
              <rect x="4" y="4" width="412" height="120" rx="8" fill="#ffffff" stroke="#1e1d1a" strokeWidth="1.5" />
              {/* Schematic bounding box 1 */}
              <rect x="28" y="20" width="76" height="90" rx="4" fill="#b9a5f5" fillOpacity="0.35" stroke="#1e1d1a" strokeWidth="1.5" strokeDasharray="4 3" />
              <rect x="28" y="14" width="70" height="16" rx="3" fill="#1e1d1a" />
              <text x="34" y="25" fill="#f8f4ee" fontSize="8.5" fontFamily="JetBrains Mono, monospace">person 0.96</text>
              <ellipse cx="66" cy="52" rx="14" ry="14" fill="#b9a5f5" stroke="#1e1d1a" strokeWidth="1.5" />
              <rect x="48" y="68" width="36" height="36" rx="10" fill="#b9a5f5" stroke="#1e1d1a" strokeWidth="1.5" />

              {/* Schematic bounding box 2 */}
              <rect x="132" y="28" width="68" height="82" rx="4" fill="#9ad8c8" fillOpacity="0.4" stroke="#1e1d1a" strokeWidth="1.5" strokeDasharray="4 3" />
              <rect x="132" y="22" width="70" height="16" rx="3" fill="#1e1d1a" />
              <text x="138" y="33" fill="#f8f4ee" fontSize="8.5" fontFamily="JetBrains Mono, monospace">person 0.91</text>
              <ellipse cx="166" cy="56" rx="12" ry="12" fill="#9ad8c8" stroke="#1e1d1a" strokeWidth="1.5" />
              <rect x="150" y="70" width="32" height="34" rx="9" fill="#9ad8c8" stroke="#1e1d1a" strokeWidth="1.5" />

              {/* Pipeline summary */}
              <rect x="228" y="24" width="170" height="22" rx="6" fill="#f8f4ee" stroke="#1e1d1a" strokeWidth="1.2" />
              <text x="238" y="38" fill="#1e1d1a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Custom Anchor Tuning</text>

              <rect x="228" y="54" width="170" height="22" rx="6" fill="#f8f4ee" stroke="#1e1d1a" strokeWidth="1.2" />
              <text x="238" y="68" fill="#1e1d1a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">NMS Threshold Filtering</text>

              <rect x="228" y="84" width="170" height="22" rx="6" fill="#f6cf57" stroke="#1e1d1a" strokeWidth="1.2" />
              <text x="238" y="98" fill="#1e1d1a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Dockerized PyTorch</text>
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'bert-intent') {
    return (
      <div className="prow-frame" aria-label="BERT intent classification inference overview">
        <div className="prow-frame-bar">
          <span className="dot-r" />
          <span className="dot-y" />
          <span className="dot-g" />
          <span className="frame-url">fastapi · bert-base-uncased · /predict</span>
        </div>
        <div style={{ padding: '22px', background: '#fff' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '10px',
              marginBottom: '18px',
            }}
          >
            {[
              { label: 'Test Accuracy', value: '93.4%', bg: '#f6cf57' },
              { label: 'Intent Classes', value: '77', bg: '#9dbbfa' },
              { label: 'Avg Latency', value: '<120 ms', bg: '#9ad8c8' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  border: '1.5px solid #1e1d1a',
                  borderRadius: '10px',
                  padding: '12px',
                  background: stat.bg,
                }}
              >
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '10.5px', textTransform: 'uppercase' }}>
                  {stat.label}
                </div>
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', fontWeight: 700, marginTop: '4px' }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              border: '1.5px solid #1e1d1a',
              borderRadius: '12px',
              padding: '16px',
              background: '#f8f4ee',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', color: '#6f6b63' }}>
              TRANSFORMER TRAINING &amp; INFERENCE FLOW
            </div>
            {[
              { step: '01 · Datasets', detail: 'Banking77 (13,000+ samples) & CLINC150' },
              { step: '02 · Optimization', detail: 'LR warm-up scheduling + gradient clipping' },
              { step: '03 · Serving', detail: 'FastAPI batch prediction endpoint' },
              { step: '04 · Evaluation', detail: 'Confusion matrices & per-class F1 scores' },
            ].map((row) => (
              <div
                key={row.step}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#fff',
                  border: '1.2px solid #1e1d1a',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  fontSize: '13px',
                }}
              >
                <span style={{ fontFamily: 'var(--ff-mono)', fontWeight: 700, fontSize: '11.5px' }}>
                  {row.step}
                </span>
                <span style={{ color: '#403e39', textAlign: 'right' }}>{row.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="prow-frame" aria-label="AI-assisted technical interview companion interface">
      <div className="prow-frame-bar">
        <span className="dot-r" />
        <span className="dot-y" />
        <span className="dot-g" />
        <span className="frame-url">hf.space · interview-companion · report</span>
      </div>
      <div style={{ padding: '22px', background: '#fff' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '16px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', color: '#6f6b63' }}>
              STRUCTURED ASSESSMENT OUTPUT
            </div>
            <div style={{ fontFamily: 'var(--ff-display)', fontSize: '18px', fontWeight: 700, marginTop: '2px' }}>
              Candidate Evaluation Rubric
            </div>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['Hire', 'Borderline', 'No Hire'].map((rec, idx) => (
              <span
                key={rec}
                style={{
                  fontFamily: 'var(--ff-mono)',
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 9px',
                  borderRadius: '999px',
                  border: '1.2px solid #1e1d1a',
                  background: idx === 0 ? '#cfe58a' : '#f8f4ee',
                }}
              >
                {rec}
              </span>
            ))}
          </div>
        </div>

        <div
          style={{
            border: '1.5px solid #1e1d1a',
            borderRadius: '12px',
            padding: '16px',
            background: '#f8f4ee',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '10px',
          }}
        >
          {[
            { label: 'Inputs', text: 'Assignments, skill & Q&A ratings, notes, transcripts' },
            { label: 'Scoring', text: 'Confidence score + structured rubric synthesis' },
            { label: 'Insights', text: 'Candidate strengths, weaknesses & performance summary' },
            { label: 'Deployment', text: 'Next.js + FastAPI + Supabase on HF Spaces & Docker' },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                background: '#fff',
                border: '1.2px solid #1e1d1a',
                borderRadius: '8px',
                padding: '11px',
              }}
            >
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase' }}>
                {item.label}
              </div>
              <div style={{ fontSize: '12.5px', color: '#403e39', marginTop: '4px', lineHeight: 1.4 }}>
                {item.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
