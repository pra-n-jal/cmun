import { C } from "@/lib/data";
import { BP } from "@/lib/basePath";

function ChamberGroup({ label, items, offset }) {
  return (
    <div className="cg">
      <div className="cgh">
        <span>{label}</span>
      </div>
      <div className="cl">
        {items.map((c, idx) => (
          <details key={c[0]}>
            <summary>
              <i>{String(offset + idx + 1).padStart(2, "0")}</i>
              <div>
                <h3>{c[0]}</h3>
                <p className="ag-pre">{c[4]}</p>
              </div>
              <span>
                {c[2]} seats · {c[3]}
              </span>
            </summary>
            <div className="dd">
              <p className="ag">{c[4]}</p>
              <div>
                <h4>{c[1]} · Key Flashpoints</h4>
                <ul>
                  {c[5].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Diplomatic Blocs</h4>
                <p>{c[6]}</p>
                <h4 style={{ marginTop: 18 }}>Procedural Thresholds</h4>
                <p className="q">{c[7]}</p>
                <a className="pill gdl" href={`${BP}${c[8]}`} target="_blank" rel="noopener noreferrer">
                  Download {c[0]} Background Guide (3 pp. PDF)
                </a>
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

export default function Chambers() {
  const track1 = C.filter((c) => c[9] === 1);
  const track2 = C.filter((c) => c[9] === 2);

  return (
    <>
      <ChamberGroup
        label="Track I · Six United Nations Organs · 360 Seats · Hybrid UNA-USA Rules"
        items={track1}
        offset={0}
      />
      <ChamberGroup
        label="Track II · Two Indian Parliamentary Chambers · 140 Seats · Bilingual (EN / HI)"
        items={track2}
        offset={track1.length}
      />
    </>
  );
}
