"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./icon";
import { Brand, PriceBox } from "./ui";
import {
  BUNDLE_OFF,
  COURSES,
  DISCOUNT_LABEL,
  GST_NOTE,
  INCLUDED,
  PRICE,
  PRICE_WAS,
  TESTIMONIALS,
  bundleLink,
  enrolLink,
  waLink,
  type Course,
} from "../lib/constants";

const GRADES = [4, 5, 6, 7, 8, 9, 10, 11, 12];

function stars(n: number) {
  return "★".repeat(n);
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}

export function LandingPage() {
  const [courseId, setCourseId] = useState(COURSES[0].id);
  const [lang, setLang] = useState("English");
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [bundleIds, setBundleIds] = useState<string[]>(["l1", "l2"]);
  const [scrolled, setScrolled] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const [fading, setFading] = useState(false);
  const [showSlots, setShowSlots] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const buyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setShowSlots(window.location.hash === "#slots");
  }, []);

  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const buy = buyRef.current;
    if (!hero || !buy) return;
    let heroOut = false;
    let buyIn = false;
    const update = () => setShowSticky(heroOut && !buyIn);
    const io1 = new IntersectionObserver((entries) => { heroOut = !entries[0].isIntersecting; update(); }, { threshold: 0.05 });
    const io2 = new IntersectionObserver((entries) => { buyIn = entries[0].isIntersecting; update(); }, { threshold: 0.15 });
    io1.observe(hero);
    io2.observe(buy);
    return () => { io1.disconnect(); io2.disconnect(); };
  }, []);

  const selectCourse = (id: string, opts?: { scroll?: string; grade?: number | null }) => {
    if (opts?.grade !== undefined) setSelectedGrade(opts.grade);
    if (id !== courseId) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce) {
        setFading(true);
        window.setTimeout(() => { setCourseId(id); setShowAll(false); setFading(false); }, 180);
      } else {
        setCourseId(id);
        setShowAll(false);
      }
    } else {
      setShowAll(false);
    }
    if (opts?.scroll) window.setTimeout(() => scrollToId(opts.scroll!), 50);
  };

  const onGrade = (g: number) => {
    const c = COURSES.find((x) => x.grades.includes(g));
    if (!c) return;
    selectCourse(c.id, { grade: g });
  };

  const bundleCourses = useMemo(() => COURSES.filter((c) => bundleIds.includes(c.id)), [bundleIds]);
  const bundleLevels = bundleCourses.map((c) => c.level).sort((a, b) => a - b);
  const bundleCount = bundleCourses.length;
  const bundleTotal = bundleCount * PRICE;
  const bundleSave = Math.round(bundleTotal * BUNDLE_OFF);
  const bundlePay = bundleTotal - bundleSave;
  const bundleHref = bundleCount >= 2 ? bundleLink(bundleLevels) : "#bundle";

  const toggleBundle = (id: string) => {
    setBundleIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  return (
    <>
      <header className={`top ${scrolled ? "scrolled" : ""}`} id="topbar">
        <div className="wrap">
          <Brand />
          <nav className="nav" aria-label="Page sections">
            <a href="#courses">Courses</a>
            <a href="#course">Curriculum</a>
            <a href="#how">How it works</a>
            <a href="#teachers">Instructors</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="btn btn-primary btn-sm" href="#buy" onClick={(e) => { e.preventDefault(); scrollToId("buy"); }}>Enrol</a>
        </div>
      </header>

      <main id="top">
        <section className="hero" ref={heroRef}>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>Teach your child how money works.</h1>
              <p className="lead">
                Recorded financial literacy courses for Grade 4 to 12, in English or <span className="ml">മലയാളം</span>. Short video lessons, a quiz after every module and a certificate at the end. Parents get a report as each module is finished. Learn from anywhere, in any time zone.
              </p>

              <div className="picker">
                <p id="cls-q">Your child's grade</p>
                <div className="chips" role="group" aria-labelledby="cls-q" id="chips">
                  {GRADES.map((g) => (
                    <button key={g} type="button" className="chip" aria-pressed={selectedGrade === g} onClick={() => onGrade(g)}>{g}</button>
                  ))}
                </div>
                <p className="match" aria-live="polite" style={{ ["--lc" as string]: course.color }}>
                  {selectedGrade ? (<><span className="sw" aria-hidden="true" /><span>Grade {selectedGrade} takes <b>Level {course.level}: {course.title}</b>, taught by {course.teacher}.</span></>) : (<span>Tap a grade to see the right course.</span>)}
                </p>
                <div className="buyline">
                  <PriceBox />
                  <a className="btn btn-primary" href="#course" onClick={(e) => { e.preventDefault(); scrollToId("course"); }}>{selectedGrade ? `See the Level ${course.level} course` : "See the course"}</a>
                </div>
              </div>
            </div>

            <div className="stage" aria-hidden="true">
              <div className={`device ${fading ? "fading" : ""}`} id="device" style={{ ["--lc" as string]: course.color, ["--on" as string]: course.on }}>
                <div className="dev-top"><i></i><i></i><i></i><span className="swap" id="mk-tab">Level {course.level}: {course.title}</span></div>
                <div className="dev-body">
                  <aside className="dev-side">
                    <p>Course modules</p>
                    <ol className="mods-mini swap" id="mk-mods">
                      {course.modules.slice(0, 8).map((m, i) => {
                        const s = i < 3 ? "done" : i === 3 ? "now" : "lock";
                        return (
                          <li key={m} className={s}>
                            <span className={`st ${s}`}>
                              {s === "done" ? <Icon id="i-check" /> : s === "lock" ? <Icon id="i-lock" /> : null}
                            </span>
                            <span>{m}</span>
                          </li>
                        );
                      })}
                    </ol>
                  </aside>
                  <div className="dev-main">
                    <p className="dev-crumb">Module 4 of 10</p>
                    <h3 className="swap" id="mk-course">Level {course.level}: {course.title}</h3>
                    <div className="lesson">
                      <span className="play"><Icon id="i-play" /></span>
                      <div className="cap">
                        <b className="swap" id="mk-now">{course.modules[3]}</b>
                        <span>Lesson 2 of 5</span>
                      </div>
                    </div>
                    <div className="vmeta">
                      <span className="av" style={{ ["--lc" as string]: course.color, ["--on" as string]: course.on }}><span className="swap" id="mk-av">{course.initials}</span></span>
                      <span>with <b className="swap" id="mk-teacher">{course.teacher}</b></span>
                      <span className="sp">05:42</span>
                    </div>
                    <div className="qcard">
                      <span className="qi"><Icon id="i-quiz" /></span>
                      <div><b>Module quiz</b><span>5 questions. Score 4 to unlock the next module.</span></div>
                      <span className="qb">Start</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="proof" aria-label="Course facts">
          <div className="wrap">
            <ul>
              <li><b>Grade 4 to 12</b>three age-matched levels</li>
              <li><b>English or <span className="ml">മലയാളം</span></b>pick the language</li>
              <li><b>Quiz in every module</b>and a certificate at the end</li>
              <li><b>Anywhere, any time</b>recorded, learn at your pace</li>
            </ul>
          </div>
        </section>

        <section className="sec" id="courses">
          <div className="wrap">
            <div className="sec-head">
              <h2>Choose a level</h2>
              <p>Each level covers three school years. Every level costs the same, in either language.</p>
            </div>
            <div className="cards" id="cards">
              {COURSES.map((c) => (
                <article key={c.id} className={`card ${c.id === course.id ? "sel" : ""}`}>
                  <div className="cover" style={{ ["--lc" as string]: c.color, ["--on" as string]: c.on }} aria-hidden="true">
                    <span className="coin c1"></span><span className="coin c2"></span>
                    <small>Level {c.level}</small><b>{c.title}</b>
                  </div>
                  <div className="card-body">
                    <h3>Level {c.level}: {c.title}</h3>
                    <p className="for">For {c.gradeLabel}, taught by {c.teacher}</p>
                    <div className="tags">
                      <span><Icon id="i-book" />10 modules</span>
                      <span><Icon id="i-clock" />3 to 4 hours</span>
                      <span><Icon id="i-report" />Parent reports</span>
                      <span><Icon id="i-globe" />English or Malayalam</span>
                    </div>
                    <PriceBox />
                  </div>
                  <div className="card-acts">
                    <button type="button" className="btn btn-quiet btn-sm" onClick={() => selectCourse(c.id, { scroll: "course" })}>View course</button>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => selectCourse(c.id, { scroll: "buy" })}>Enrol</button>
                  </div>
                </article>
              ))}
            </div>

            <div className="bundle" id="bundle">
              <div>
                <h3>Children in different grades? Get 10% off 2 or more courses.</h3>
                <p>Pick the levels you need. Brothers and sisters in the same level can share one course.</p>
              </div>
              <fieldset className="b-pick" id="b-pick">
                <legend className="sr">Courses in your bundle</legend>
                {COURSES.map((c) => (
                  <label key={c.id}>
                    <input type="checkbox" checked={bundleIds.includes(c.id)} onChange={() => toggleBundle(c.id)} />
                    <span><b>Level {c.level}: {c.title}</b><small>{c.gradeLabel}</small></span>
                  </label>
                ))}
              </fieldset>
              <div className="b-total">
                <div className="b-sum" aria-live="polite">
                  {bundleCount >= 2 ? (
                    <>
                      <div className="row" style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}><span className="price">₹{bundlePay.toLocaleString("en-IN")}</span><span className="gst">incl. GST</span></div>
                      <div className="row" style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap", marginTop: 4 }}><s>₹{bundleTotal.toLocaleString("en-IN")}</s><span className="save">Save ₹{bundleSave.toLocaleString("en-IN")}</span></div>
                      <div style={{ marginTop: 8, fontSize: 14, color: "var(--ink-2)" }}>{bundleCount} courses, 10% off</div>
                    </>
                  ) : (
                    <div style={{ color: "var(--muted)" }}>Pick 2 or more courses to get 10% off.</div>
                  )}
                </div>
                <a className="btn btn-primary btn-block" href={bundleHref} target="_blank" rel="noopener" aria-disabled={bundleCount < 2} onClick={(e) => { if (bundleCount < 2) e.preventDefault(); }}>Enrol in the bundle</a>
              </div>
            </div>
          </div>
        </section>

        <section id="course" aria-labelledby="d-title">
          <div className="d-head">
            <div className="wrap" id="d-head">
              <div className="lvsw" role="tablist" aria-label="Course level">
                {COURSES.map((x) => (
                  <button key={x.id} type="button" role="tab" aria-selected={x.id === course.id} onClick={() => selectCourse(x.id)}>
                    Level {x.level}<small>{x.gradeLabel}</small>
                  </button>
                ))}
              </div>
              <h2 id="d-title">Financial Literacy Level {course.level}: {course.title}</h2>
              <p className="blurb">{course.blurb}</p>
              <div className="d-facts">
                <span><Icon id="i-user" /><span>For <b>{course.gradeLabel}</b></span></span>
                <span><Icon id="i-video" /><span><b>10 modules</b>, 3 to 4 hours</span></span>
                <span><Icon id="i-globe" /><span><b>English</b> or <b>Malayalam</b></span></span>
                <span><Icon id="i-cert" /><span><b>Certificate</b> on completion</span></span>
              </div>
            </div>
          </div>
          <div className="wrap d-grid">
            <aside className="d-aside">
              <div className="buy" id="buy" ref={buyRef} style={{ ["--lc" as string]: course.color }}>
                <div className="buy-top"></div>
                <div className="buy-in">
                  <h3>Level {course.level}: {course.title}</h3>
                  <PriceBox />
                  <fieldset className="lang">
                    <legend>Course language</legend>
                    {["English", "Malayalam"].map((l) => (
                      <label key={l}>
                        <input type="radio" name="lang" value={l} checked={lang === l} onChange={() => setLang(l)} />
                        <span>{l}{l === "Malayalam" ? <small lang="ml">മലയാളം</small> : ""}</span>
                      </label>
                    ))}
                  </fieldset>
                  <a className="btn btn-primary btn-block" id="enrol" href={enrolLink(course, lang)} target="_blank" rel="noopener">Enrol in Level {course.level}</a>
                  <a className="btn btn-quiet btn-block" href={waLink(`Hi Finquo Junior! I have a question about Financial Literacy Level ${course.level} (${course.gradeLabel}).`)} target="_blank" rel="noopener"><Icon id="i-wa" />Ask a question</a>
                  <p className="fine">One-time payment with 2 years of access. Purchases are non-refundable (<a href="/policies#refunds">policy</a>).</p>
                  <div className="incl">
                    <p>This course includes</p>
                    <ul style={{ display: "grid", gap: 10 }}>
                      {INCLUDED.map((item) => (<li key={item.text}><Icon id={item.icon} />{item.text}</li>))}
                    </ul>
                  </div>
                </div>
              </div>
            </aside>

            <div className="d-main" id="d-main">
              <div>
                <h3>What your child will learn</h3>
                <ul className="learn">
                  {course.outcomes.map((o) => (<li key={o}><Icon id="i-check" />{o}</li>))}
                </ul>
              </div>
              <div>
                <h3>Course content</h3>
                <p className="c-meta">10 modules, each with 5 to 6 short videos and a quiz. 3 to 4 hours of video in total.</p>
                <ol className={`mods ${showAll ? "" : "collapsed"}`}>
                  {course.modules.map((m, i) => (
                    <li key={m}>
                      <span className="mn">{i + 1}</span>
                      <span>{m}</span>
                      <span className="mx"><Icon id="i-quiz" />Quiz</span>
                    </li>
                  ))}
                </ol>
                <button type="button" className="more" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>{showAll ? "Show fewer modules" : "Show all 10 modules"}</button>
              </div>
              <div>
                <h3>Instructor</h3>
                <div className="inst">
                  <span className="av" style={{ ["--lc" as string]: course.color, ["--on" as string]: course.on }} aria-hidden="true">{course.initials}</span>
                  <div>
                    <b>{course.teacher}</b>
                    <small>Finquo Junior Master Mentor</small>
                    <p>{course.bio}</p>
                  </div>
                </div>
              </div>
              <div>
                <h3>What you need</h3>
                <ul className="req">
                  <li><Icon id="i-check" />A phone, tablet or computer with internet</li>
                  <li><Icon id="i-check" />Best for students in {course.gradeLabel}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="sec alt" id="inside" style={{ display: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <h2>See inside the course</h2>
              <p>A quick look at the lessons, quizzes and the certificate your child works toward.</p>
            </div>
            <div className="shots" id="shots"></div>
          </div>
        </section>

        <section className="sec alt" id="how">
          <div className="wrap">
            <div className="sec-head">
              <h2>How the course works</h2>
              <p>The same simple path in every level, so your child always knows what comes next.</p>
            </div>
            <ol className="steps">
              <li className="step"><span className="n">1</span><h3>Enrol and get a login</h3><p>Pick the level and language. We share your child's login after you enrol.</p></li>
              <li className="step"><span className="n">2</span><h3>Watch the lessons</h3><p>5 to 6 short videos in each module, with real-life examples.</p></li>
              <li className="step"><span className="n">3</span><h3>Pass the module quiz</h3><p>5 questions at the end of each module. A score of 4 unlocks the next one, and parents get a report.</p></li>
              <li className="step"><span className="n">4</span><h3>Earn the certificate</h3><p>Finish all 10 modules to receive a Finquo Junior certificate.</p></li>
            </ol>
            <ul className="rules">
              <li><Icon id="i-lock" /><span><b>One step at a time.</b> The next module opens when your child passes the quiz.</span></li>
              <li><Icon id="i-retry" /><span><b>They can try again.</b> Quizzes can be retaken, and videos can be rewatched.</span></li>
              <li><Icon id="i-report" /><span><b>You stay in the loop.</b> A progress report is shared after each module.</span></li>
              <li><Icon id="i-cal" /><span><b>Plenty of time.</b> Your child gets 2 years of access to the course.</span></li>
            </ul>
          </div>
        </section>

        <section className="sec" id="teachers">
          <div className="wrap">
            <div className="sec-head">
              <h2>The teachers behind the course</h2>
              <p>Each level is taught by a Finquo Junior Master Mentor who knows that age group well.</p>
            </div>
            <div className="teachers">
              {COURSES.map((c) => (
                <article className="t-card inst" key={c.id}>
                  <span className="av" style={{ ["--lc" as string]: c.color, ["--on" as string]: c.on }} aria-hidden="true">{c.initials}</span>
                  <div>
                    <b>{c.teacher}</b>
                    <small>Level {c.level}, {c.gradeLabel}</small>
                    <p>{c.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <div className="sec-head">
              <h2>Recorded course or live 1-on-1?</h2>
              <p>Both teach real money skills. Pick the format that fits your child.</p>
            </div>
            <div className="compare">
              <div className="plan on">
                <span className="flag">This page</span>
                <div>
                  <h3>Recorded course</h3>
                  <p style={{ color: "var(--ink-2)", fontSize: 15, marginTop: 4 }}>Learn at your own pace, in your own time zone.</p>
                </div>
                <PriceBox />
                <dl>
                  <div><dt>Format</dt><dd>Recorded video lessons</dd></div>
                  <div><dt>Schedule</dt><dd>Any time, from anywhere</dd></div>
                  <div><dt>Language</dt><dd>English or Malayalam</dd></div>
                  <div><dt>Access</dt><dd>2 years, rewatch anytime</dd></div>
                </dl>
                <a className="btn btn-primary btn-block" href="#courses" onClick={(e) => { e.preventDefault(); scrollToId("courses"); }}>Choose a level</a>
              </div>
              <div className="plan">
                <div>
                  <h3>Live 1-on-1</h3>
                  <p style={{ color: "var(--ink-2)", fontSize: 15, marginTop: 4 }}>A personal mentor, live, at a time that works for you.</p>
                </div>
                <div className="price" style={{ fontSize: 26 }}>Personal pricing</div>
                <dl>
                  <div><dt>Format</dt><dd>Live sessions with a mentor</dd></div>
                  <div><dt>Schedule</dt><dd>Book a time that suits you</dd></div>
                  <div><dt>Language</dt><dd>English or Malayalam</dd></div>
                  <div><dt>Best for</dt><dd>Personal guidance and feedback</dd></div>
                </dl>
                <a className="btn btn-quiet btn-block" href="https://finquo.ai" target="_blank" rel="noopener">See the live programme</a>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="reviews">
          <div className="wrap">
            <div className="sec-head">
              <h2>What parents say</h2>
              <p>From parents whose children have learned with Finquo Junior.</p>
            </div>
            {TESTIMONIALS[0] && (
              <figure className="review">
                <div className="stars" aria-label={`${TESTIMONIALS[0].stars} out of 5 stars`}>{stars(TESTIMONIALS[0].stars)}</div>
                <blockquote style={{ marginTop: 14 }}>{TESTIMONIALS[0].quote}</blockquote>
                <figcaption>
                  <span className="av" style={{ ["--lc" as string]: "var(--l3)", ["--on" as string]: "#fff" }} aria-hidden="true">NK</span>
                  <span><b>{TESTIMONIALS[0].name}</b> · {TESTIMONIALS[0].detail}</span>
                </figcaption>
              </figure>
            )}
            {showSlots && (
              <div className="rv-grid">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <figure className="rv-card slot" key={n}><b>Parent review slot {n + 1}</b><span>Real testimonial</span></figure>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="sec alt" id="faq">
          <div className="wrap">
            <div className="sec-head">
              <h2>Questions parents ask</h2>
            </div>
            <div className="faq">
              <details>
                <summary>Which level should my child take?</summary>
                <p>Level 1 is for Grade 4 to 6, Level 2 for Grade 7 to 9 and Level 3 for Grade 10 to 12. Each level is written for that age group. If you're unsure, <a href={waLink("Hi Finquo Junior! I'd like help choosing the right level for my child.")} target="_blank" rel="noopener">ask us on WhatsApp</a> and we'll help you pick.</p>
              </details>
              <details>
                <summary>Is this a live class?</summary>
                <p>No. This is a recorded, self-paced course, so your child can learn at any time and from any time zone. If you want a personal mentor in live 1-on-1 sessions, see our <a href="https://finquo.ai" target="_blank" rel="noopener">live programme</a>.</p>
              </details>
              <details>
                <summary>How long does the course take?</summary>
                <p>Each level has 10 modules and about 3 to 4 hours of video in total (50+ short lessons). Most families finish a module in about a week, but your child can go faster or slower. Access lasts for 2 years.</p>
              </details>
              <details>
                <summary>What language is the course in?</summary>
                <p>You choose English or Malayalam when you enrol. The lessons, examples and quizzes come in the language you pick.</p>
              </details>
              <details>
                <summary>What happens after I pay?</summary>
                <p>We share your child's login. They can start the first lesson right away on a phone, tablet or computer.</p>
              </details>
              <details>
                <summary>Do you share progress with parents?</summary>
                <p>Yes. You get a progress report after each module, and your child earns a certificate after finishing all 10 modules.</p>
              </details>
              <details>
                <summary>What if my child fails a quiz?</summary>
                <p>They can watch the lessons again and retake the quiz. A score of 4 out of 5 unlocks the next module. There's no penalty for trying again.</p>
              </details>
              <details>
                <summary>Can two of my children share one course?</summary>
                <p>Yes. Brothers and sisters in the same grade range can share one course purchase. If they're in different levels, the 10% bundle covers them.</p>
              </details>
              <details>
                <summary>Is there a refund?</summary>
                <p>Purchases are non-refundable. Please read the curriculum and <a href={waLink("Hi Finquo Junior! I have a question before enrolling.")} target="_blank" rel="noopener">ask us anything</a> before you enrol. You can read the full <a href="/policies#refunds">refund policy</a>.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="closing">
          <div className="wrap">
            <div>
              <h2>A skill they'll use for life.</h2>
              <p>Start with the level that fits your child today.</p>
            </div>
            <div className="btns">
              <a className="btn btn-primary" href="#buy" onClick={(e) => { e.preventDefault(); scrollToId("buy"); }}>Enrol now, ₹11,950</a>
              <a className="btn btn-quiet" href={waLink("Hi Finquo Junior! I have a question about the recorded courses.")} target="_blank" rel="noopener"><Icon id="i-wa" />Ask on WhatsApp</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="cols">
            <div>
              <Brand />
              <p style={{ marginTop: 14, maxWidth: "38ch" }}>Recorded financial literacy courses for Grade 4 to 12, in English and Malayalam.</p>
            </div>
            <div>
              <h4>Contact</h4>
              <p><a href="mailto:info@finquo.ai">info@finquo.ai</a></p>
              <p>Phone and WhatsApp</p>
              <p><a href="tel:+919745001121">+91 97450 01121</a></p>
              <p><a href="tel:+971543689895">+971 54 368 9895</a></p>
            </div>
            <div>
              <h4>More from Finquo</h4>
              <p><a href="https://finquo.ai" target="_blank" rel="noopener">Live 1-on-1 programme</a></p>
              <p><a href="https://webinar.finquo.ai" target="_blank" rel="noopener">Free webinar</a></p>
              <p><a href="https://finquo.ai/mentors" target="_blank" rel="noopener">Mentors</a></p>
            </div>
          </div>
          <p className="legal">© 2026 FinQuo Versity And Edutech Private Limited. All rights reserved. <a href="/policies" style={{ textDecoration: "underline" }}>Terms, privacy and refund policy</a></p>
        </div>
      </footer>

      <div className={`sticky ${showSticky ? "show" : ""}`} id="sticky">
        <div><span className="nm" id="sticky-nm">Level {course.level}: {course.title}</span><b>₹11,950</b> <span className="gst">incl. GST</span></div>
        <a className="btn btn-primary" href="#buy" onClick={(e) => { e.preventDefault(); scrollToId("buy"); }}>Enrol</a>
      </div>
    </>
  );
}


