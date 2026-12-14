import { D } from "@/lib/data";

export default function Days() {
  return (
    <div className="days">
      {D.map((d) => (
        <div key={d[0]}>
          <h3>{d[0]}</h3>
          <p className="s">{d[1]}</p>
          <ul>
            {d[2].map((r) => (
              <li key={r[0]} className={r[2] ? "m" : undefined}>
                <b>{r[0]}</b><span>{r[1]}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
