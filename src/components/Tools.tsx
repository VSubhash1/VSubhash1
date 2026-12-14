import { TOOL_GROUPS } from '../data/portfolio';

export function Tools() {
  return (
    <div className="tools-block" aria-label="Tools and technologies">
      {TOOL_GROUPS.map((group) => (
        <div key={group.label} className="tool-row">
          <span className="tool-label">{group.label}</span>
          <div className="tag-row" style={{ marginTop: 0 }}>
            {group.items.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
