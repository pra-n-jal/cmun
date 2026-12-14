import Loader from "@/components/Loader";
import ScrollFX from "@/components/ScrollFX";
import WaveText from "@/components/WaveText";
import Chambers from "@/components/Chambers";
import Days from "@/components/Days";
import Band from "@/components/Band";
import { MAP_W, MAP_H, MAP_PATH } from "@/lib/mapPath";
import { USPS, PP_RUBRIC, DOCS } from "@/lib/data";
import { BP } from "@/lib/basePath";

const T1 = "United Nations General Assembly · Security Council · Human Rights Council · WHO · UNEP · UN Women · ";
const T2 = "Lok Sabha · All India Political Parties Meet · Bilingual EN / HI · T−15 Mock Clinics · 80/20 Rubric · ";

export default function Home() {
  return (
    <>
      <ScrollFX />
      <Loader />
      <nav>
        <span className="navl">
          <a className="u" href="#chambers">Chambers</a>
          <a className="u nav-hide" href="#scoring">Scoring</a>
          <a className="u" href="#sponsors">Sponsors</a>
        </span>
        <a className="mk" href="#top" aria-label="Convival '27">
          <span className="mk-i">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${BP}/logo.png`} alt="Convival '27" width="44" height="36" />
          </span>
          <span className="mk-t">Convival &apos;27</span>
        </a>
        <span className="navr">
          <a className="u nav-hide" href="#schedule">Schedule</a>
          <a className="u" href="#dates">Docs</a>
          <a className="u" href="#contact">Contact</a>
        </span>
      </nav>
      <main id="top">
        <header className="ps">
          <p className="pre">Convival &apos;27 · New Delhi</p>
          <div className="stage">
            <svg className="map" viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <path fillRule="evenodd" d={MAP_PATH} />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="gv" src={`${BP}/gavel.jpg`} alt="A hand raising a gavel" width="560" height="720" />
            <a className="rb r1" href="#chambers"><span>{T1.repeat(3)}</span></a>
            <a className="rb r2" href="#chambers"><span>{T2.repeat(4)}</span></a>
            <p className="stk">8 chambers<br />500 seats<br />2 days</p>
          </div>
          <div className="bot">
            <h1>Convival &apos;27</h1>
            <p>
              A two-day in-person diplomatic and parliamentary conclave in New Delhi. Six UN organs, two bilingual (EN/HI) Indian chambers, an audited 80/20 rubric, and T−15 mock clinics—built so research beats rhetoric.
            </p>
          </div>
        </header>

        <section className="ty" aria-label="Policy over noise, scored on rigor">
          <div className="badge" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs><path id="bc" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" /></defs>
              <text><textPath href="#bc">8 chambers • 500 seats • New Delhi • </textPath></text>
            </svg>
            <b>C</b>
          </div>
          <p className="a slide l" aria-label="Policy"><WaveText text="Policy" /></p>
          <p className="b">over</p>
          <p className="c slide r" aria-label="Noise"><WaveText text="Noise" /></p>
          <p className="d">scored on</p>
          <p className="e slide l" aria-label="Rigor"><WaveText text="Rigor" /></p>
          <p className="f"><span>80</span><i>&amp;</i><span>20</span></p>
          <p className="g2"><b>Research</b><span>/</span><b>Draft</b><span>/</span><b>Lobby</b><span>/</span><b>Negotiate</b></p>
        </section>

        <Band text="80% substance · 20% oratory · T−15 mock clinics · Bilingual EN / HI · " />
        <section id="about" className="paper">
          <img className="gv2" src={`${BP}/gavel.jpg`} alt="" aria-hidden="true" />
          <span className="tag"><b>[01]</b> // Why Convival</span>
          <div className="wwd">
            <span className="lab">Built for intellectual parity</span>
            <p>
              Most MUNs reward <em>accent polish and last-hour noise</em>. Convival is engineered around <em>published rubrics, bilingual access, pre-conference clinics, and audited scoring</em>.
            </p>
          </div>
          <div className="usp">
            {USPS.map((u) => (
              <div key={u[0]}>
                <b>{u[0]}</b>
                <h3>{u[1]}</h3>
                <p>{u[2]}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="chambers">
          <span className="tag"><b>[02]</b> // Chambers · 500 Allocated Seats</span>
          <div className="wwd" style={{ marginBottom: "50px" }}>
            <p>
              <em>360 UN seats</em> on Hybrid UNA-USA rules and <em>140 Indian parliamentary seats</em> on a bilingual EN/HI floor. Open any chamber for flashpoints, blocs, and its 3-page Background Guide.
            </p>
          </div>
          <Chambers />
        </section>

        <Band tone="b" rev text="Session-by-session scoring · 3-year COI disclosure · 15-min oral feedback · " />
        <section id="scoring" className="paper">
          <span className="tag"><b>[03]</b> // Scoring &amp; Integrity</span>
          <div className="wwd" style={{ marginBottom: "40px" }}>
            <p>
              Chairs score every session out of <em>100</em> to kill recency bias—and every Day 2 score jump is <em>audited</em>.
            </p>
          </div>
          <div className="sc">
            <p className="stk2">80% substance<br />20% oratory<br />15-min feedback</p>
            <div className="sr"><b>25</b><div><strong>Research depth &amp; factual command</strong><p>Cite treaties, UN resolutions, domestic statutes, and empirical data. Dismantle opposing claims with verified facts.</p></div></div>
            <div className="sr"><b>20</b><div><strong>Foreign policy &amp; portfolio fidelity</strong><p>Stay inside your country’s or political portfolio’s real-world redlines and historical voting record.</p></div></div>
            <div className="sr"><b>20</b><div><strong>Lobbying &amp; bloc leadership</strong><p>Build coalitions in unmoderated caucuses constructively without crowding out quieter delegates.</p></div></div>
            <div className="sr"><b>20</b><div><strong>Oratory &amp; POI handling</strong><p>Structured Hook–Policy–Solutions delivery, time management, and calm Points of Information. Zero weight on accent.</p></div></div>
            <div className="sr"><b>15</b><div><strong>Resolution &amp; communiqué craft</strong><p>Legally sound operative clauses with realistic financing, monitoring, and full QARMA coverage.</p></div></div>

            <div className="pp-wrap">
              <span className="lab">Mandatory T − 7 Position Paper · 20 Points</span>
              <div className="pp-grid">
                {PP_RUBRIC.map((p) => (
                  <div key={p[1]}>
                    <b>{p[0]}</b>
                    <strong>{p[1]}</strong>
                    <p>{p[2]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="aw">
              <div><b>5</b><span>Best Delegate</span><small>1 per committee</small></div>
              <div><b>3</b><span>High Commendation</span><small>1 per committee</small></div>
              <div><b>2</b><span>Special Mention</span><small>1–2 per committee</small></div>
              <div><b>1</b><span>Verbal Mention</span><small>2–3 per committee</small></div>
              <div><b>1</b><span>Best Position Paper</span><small>1 per committee</small></div>
            </div>
          </div>
          <p className="note">
            <b>Anti-Bias &amp; Eligibility:</b> Chairs disclose any 3-year school or college overlap with delegates (requiring independent co-chair scoring), the Secretary-General and USG Academics audit Day 2 score jumps, and Session IV ends with <b>15 minutes of oral chair feedback</b>. Trophy points count toward the <b>Best Delegation Institutional Trophy</b> (tiebreaker: Best Delegate count, then High Commendations). Position papers are due at <b>T − 7</b> (≤15% plagiarism); missing papers or live LLM abuse disqualify you from awards.
          </p>
        </section>

        <Band rev text="Tier 1 masterclasses · Tier 2 90-min mock clinics · Speak Hindi or English · " />
        <section id="schedule">
          <span className="tag"><b>[04]</b> // Prep &amp; 2-Day Schedule</span>
          <div className="tl">
            <div><b>T − 45</b><span>Registration portal opens; institutional outreach begins; Anchor Chairs finalized.</span></div>
            <div><b>T − 30</b><span>Country and portfolio allotments plus 8 Background Guides released.</span></div>
            <div><b>T − 15</b><span>Two-tier prep begins: Tier 1 Masterclasses + Tier 2 90-minute Mock Simulation Clinics.</span></div>
            <div><b>T − 07</b><span>Position papers due (≤15% plagiarism). Chair Conflict-of-Interest disclosures filed.</span></div>
            <div><b>T − 00</b><span>Two-day in-person conclave in New Delhi (Venue &amp; Dates: To Be Announced).</span></div>
            <div><b>T + 07</b><span>Post-conference dossier and compiled resolutions released.</span></div>
          </div>
          <Days />
        </section>

        <section id="dates" className="blue">
          <svg className="bgmap" viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path fillRule="evenodd" d={MAP_PATH} />
          </svg>
          <span className="tag"><b>[05]</b> // Venue &amp; Official Prep Pack</span>
          <div className="dt">
            <span className="g">2027</span>
            <span className="g">NEW DELHI</span>
            <span className="n u">Venue &amp; Exact Calendar Dates: To Be Announced (TBA) · 300–500 Projected Delegates</span>
          </div>
          <div className="docs">
            {DOCS.map((d) => (
              <a key={d[0]} className="doc-card" href={`${BP}${d[3]}`} target="_blank" rel="noopener noreferrer">
                <span className="u">{d[1]}</span>
                <h3>{d[0]}</h3>
                <p>{d[2]}</p>
                <b>Download PDF →</b>
              </a>
            ))}
          </div>
        </section>

        <section id="safety" className="paper">
          <span className="tag"><b>[06]</b> // Safeguarding &amp; TIC Brief</span>
          <div className="sf">
            <div><h3>POCSO &amp; Zero Tolerance</h3><p>Harassment, discrimination, bullying, tobacco, vapes, alcohol, or drugs trigger immediate expulsion without refund and institutional notification. Female and Male Grievance Officers are stationed on-site.</p></div>
            <div><h3>Minors &amp; Perimeter IDs</h3><p>Color-coded photo IDs must be worn visibly at all times. School delegates cannot leave the venue during conference hours without written permission from their Teacher-in-Charge (TIC).</p></div>
            <div><h3>Medical Standby</h3><p>An equipped First-Aid Health Station and an emergency standby ambulance operate continuously through every conference hour.</p></div>
            <div><h3>AI &amp; Academic Integrity</h3><p>All Position Papers undergo plagiarism screening (≤15% cap). Live LLM generation during committee sessions or fabricated citations result in immediate award disqualification.</p></div>
          </div>
        </section>

        <section id="sponsors">
          <span className="tag"><b>[07]</b> // Sponsors &amp; Partners</span>
          <div className="sp-grid" aria-label="Sponsors to be announced">
            <div aria-hidden="true" />
            <div aria-hidden="true" />
            <div aria-hidden="true" />
            <div aria-hidden="true" />
          </div>
        </section>

        <section id="contact" className="paper">
          <span className="tag"><b>[08]</b> // Contact</span>
          <div className="ct">
            <span className="lab">General, Delegation &amp; Partnership Inquiries</span>
            <a className="ct-mail rl" href="mailto:Info.convival@gmail.com">
              Info.convival@gmail.com
            </a>
            <p className="ct-note">
              For institutional delegations, school &amp; college outreach, sponsorships, and position paper queries.
            </p>
          </div>
        </section>

        <section className="cta red" id="join">
          <h2>Claim <span className="bk">Y</span>our Seat</h2>
          <div className="cta-actions">
            <a className="calink" href="mailto:Info.convival@gmail.com?subject=Convival%20'27%20%E2%80%94%20Delegate%20%2F%20Delegation%20Inquiry">
              Pre-Register / Delegation Inquiry
            </a>
            <a className="pill" href={`${BP}/docs/Convival_MUN_2026_Conclave_Brochure.pdf`} target="_blank" rel="noopener noreferrer">
              Download Brochure (PDF)
            </a>
          </div>
          <p>
            Registration opens 45 days before the conference · School &amp; Collegiate Delegations welcome<br />
            Direct Desk: Info.convival@gmail.com
          </p>
        </section>
      </main>
      <footer>
        <span>Convival &apos;27 · New Delhi (Venue TBA)</span>
        <span>Secretariat: Secretary-General · Director-General · USG Academics · Delegate Affairs · Finance · Hospitality, Media &amp; Tech</span>
      </footer>
    </>
  );
}
