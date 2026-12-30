import { useEffect, useState, useRef, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import {
  Clapperboard,
  Download,
  ArrowUpRight,
  UserRound,
  Layers,
  CodeXml,
  Award,
  GraduationCap,
  Mail,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Maximize,
  Minimize,
  MapPin,
  Monitor,
  FolderOpen,
  PanelsTopLeft,
  Film,
  RotateCcw,
  ChevronRight,
  Globe,
  AudioLines,
} from "lucide-react";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import {
  ui,
  groups,
  starts,
  times,
  projects,
  rows,
  links,
  colors,
  name,
  type Lang,
} from "./data";
import { sky } from "./sky";
sky(document.querySelector("canvas")!);
const icons = [UserRound, Layers, CodeXml, Award, GraduationCap, Mail];
const base = import.meta.env.BASE_URL;
const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
const stamp = (t: number) => "00:00:" + pad(t) + ":" + pad((t * 30) % 30);
const style = (i: number) => ({ "--accent": colors[i] }) as CSSProperties;
function Gallery({
  images,
  title,
  lang,
}: {
  images: string[];
  title: string;
  lang: Lang;
}) {
  const film = title === "Portfolio film",
    [n, N] = useState(film ? -1 : 0),
    [paused, B] = useState(true),
    v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    function stop() {
      if (mq.matches) v.current?.pause();
    }
    mq.addEventListener("change", stop);
    return () => mq.removeEventListener("change", stop);
  }, []);
  if (!images.length) return null;
  const src = (i: number) => base + images[i] + ".jpg";
  return (
    <div className="gallery">
      {n < 0 ? (
        <video
          ref={v}
          muted
          loop
          playsInline
          autoPlay={!matchMedia("(prefers-reduced-motion: reduce)").matches}
          onPlay={() => B(false)}
          onPause={() => B(true)}
          poster={src(0)}
          src={base + "film.mp4"}
        />
      ) : (
        <a href={src(n)} target="_blank" rel="noreferrer">
          <img src={src(n)} alt={title + " " + (n + 1)} />
        </a>
      )}
      <div>
        {film && (
          <button
            onClick={() => {
              if (n >= 0) {
                N(-1);
                return;
              }
              if (paused) void v.current?.play();
              else v.current?.pause();
            }}
          >
            {n >= 0 ? "Film" : paused ? ui.play[lang] : ui.pause[lang]}
          </button>
        )}
        {images.map((f, i) => (
          <button key={f} aria-pressed={n === i} onClick={() => N(i)}>
            <img src={src(i)} alt={title + " " + (i + 1)} />
          </button>
        ))}
      </div>
    </div>
  );
}
function App() {
  const [lang, L] = useState<Lang>(localStorage.lang === "fr" ? "fr" : "en"),
    [time, T] = useState(0),
    [playing, P] = useState(false),
    [full, F] = useState(false),
    [simple, S] = useState(location.hash === "#simple"),
    [progress, R] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches ? 100 : 0,
    ),
    [photo, H] = useState(true),
    [cv, C] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const s = (key: keyof typeof ui) => ui[key][lang];
  const index = times.filter((v) => time >= v).length - 1,
    group = index === 0 ? 0 : index <= 10 ? 1 : index - 9;
  function seek(t: number) {
    P(false);
    T(Math.max(0, Math.min(30, t)));
  }
  function step(d: number) {
    seek(times[Math.max(0, index + d)] ?? 30);
  }
  function toggle() {
    if (time >= 30) T(0);
    P(!playing);
  }
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.lang = lang;
  }, [lang]);
  useEffect(() => {
    fetch(base + "cv.pdf", { method: "HEAD" })
      .then((r) => C(r.ok && !!r.headers.get("content-type")?.includes("pdf")))
      .catch(() => C(false));
    const change = () => {
      S(location.hash === "#simple");
      F(false);
      P(false);
      scrollTo(0, 0);
    };
    window.addEventListener("hashchange", change);
    const start = performance.now();
    const timer = setInterval(() => {
      const p = Math.min(100, Math.floor((performance.now() - start) / 8));
      R((old) => Math.max(old, p));
      if (p === 100) clearInterval(timer);
    }, 25);
    return () => {
      clearInterval(timer);
      removeEventListener("hashchange", change);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const start = performance.now() - time * 1000;
    const id = setInterval(() => {
      const t = (performance.now() - start) / 1000;
      T(Math.min(30, t));
      if (t >= 30) P(false);
    }, 33);
    return () => clearInterval(id);
  }, [playing]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (simple || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "Escape") F(false);
    }
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });
  useEffect(() => {
    const r = rail.current;
    if (r && r.scrollWidth > r.clientWidth)
      r.scrollLeft = (r.scrollWidth * time) / 30 - r.clientWidth * 0.35;
  }, [index, simple, full]);
  function content(i: number) {
    const g = i === 0 ? 0 : i <= 10 ? 1 : i - 9,
      p = projects[i - 1],
      Icon = icons[g];
    return (
      <article key={i} style={style(g)} className={i ? "" : "hero"}>
        {i === 0 ? (
          <>
            <div className="portrait">
              {photo ? (
                <img
                  src={base + "photo.jpg"}
                  alt={name}
                  onError={() => H(false)}
                />
              ) : (
                "AA"
              )}
            </div>
            <div>
              <small>
                <span className="dot" />
                {groups[0][lang]} / 01
              </small>
              <h1>
                {name}
                <em>.</em>
              </h1>
              <strong>{s("role")}</strong>
              <address>
                <MapPin />
                {s("city")}
              </address>
              <p>{s("bio")}</p>
            </div>
          </>
        ) : (
          <>
            <small>
              <Icon />
              {g === 1
                ? i === 1
                  ? s("feature")
                  : i <= 5
                    ? "Freelance"
                    : i >= 9
                      ? groups[1][lang]
                      : s("academic")
                : groups[g][lang]}{" "}
              {p && p.date[lang]}
            </small>
            <h2>{p?.title ?? groups[g][lang]}</h2>
            {p ? (
              <>
                <strong className="summary">{p.body[lang]}</strong>
                {p.url && <a href={p.url}>{p.title}</a>}
                <Gallery images={p.images} title={p.title} lang={lang} />
              </>
            ) : g === 5 ? (
              links.map(([n, url]) => (
                <a key={n} href={url}>
                  {n}
                  <ArrowUpRight />
                </a>
              ))
            ) : (
              rows[g].map((r) => (
                <div className="row" key={r.en}>
                  {r[lang]}
                </div>
              ))
            )}
          </>
        )}
      </article>
    );
  }
  return (
    <>
      <header>
        <b>
          <Clapperboard />
          adil_aameur<span>.project</span>
        </b>
        <a href={simple ? "#editor" : "#simple"}>
          <PanelsTopLeft />
          {s(simple ? "editor" : "simple")}
        </a>
        <button onClick={() => L(lang === "en" ? "fr" : "en")}>
          <Globe />
          <span className={lang === "en" ? "on" : ""}>EN</span> |{" "}
          <span className={lang === "fr" ? "on" : ""}>FR</span>
        </button>
        {cv && (
          <a
            className="export"
            download
            href={base + "cv.pdf"}
            aria-label={s("export")}
          >
            <Download />
            <span>{s("export")}</span>
          </a>
        )}
        <a className="primary" href={links[0][1]}>
          {s("contact")}
          <ArrowUpRight />
        </a>
      </header>
      {simple ? (
        <main>{times.map((_, i) => content(i))}</main>
      ) : (
        <div className={full ? "layout full" : "layout"}>
          <aside>
            <label>
              <FolderOpen />
              {s("bin")}
            </label>
            {groups.map((v, i) => {
              const Icon = icons[i];
              return (
                <button
                  style={style(i)}
                  key={i}
                  aria-current={group === i}
                  onClick={() => seek(starts[i])}
                >
                  <Icon />
                  {v[lang]}
                  <ChevronRight />
                </button>
              );
            })}
          </aside>
          <section>
            <label>
              <Monitor />
              {s("monitor")} <span>/</span> {groups[group][lang]}
              <code>{stamp(time)}</code>
            </label>
            <div className="screen">{content(index)}</div>
            <footer>
              <code>
                {pad(time / 60)}:{pad(time)} <span>/ 00:30</span>
              </code>
              <div>
                <button aria-label={s("prev")} onClick={() => step(-1)}>
                  <SkipBack />
                </button>
                <button
                  className="play"
                  aria-label={s(playing ? "pause" : "play")}
                  onClick={toggle}
                >
                  {playing ? <Pause /> : <Play />}
                </button>
                <button aria-label={s("next")} onClick={() => step(1)}>
                  <SkipForward />
                </button>
              </div>
              <button
                aria-label={s(full ? "exit" : "full")}
                onClick={() => F(!full)}
              >
                {full ? <Minimize /> : <Maximize />}
              </button>
            </footer>
          </section>
          <nav>
            <label>
              <Film />
              {s("timeline")}
              <button aria-label={s("replay")} onClick={() => seek(0)}>
                <RotateCcw />
              </button>
            </label>
            <div ref={rail} className="rail">
              <div
                className="tracks"
                onPointerDown={(e) => {
                  if ((e.target as HTMLElement).closest("button")) return;
                  if (
                    e.pointerType === "mouse" ||
                    (e.target as HTMLElement).closest("i")
                  )
                    e.currentTarget.setPointerCapture(e.pointerId);
                  if (
                    e.pointerType === "mouse" ||
                    (e.target as HTMLElement).closest("i")
                  )
                    seek(
                      ((e.clientX -
                        e.currentTarget.getBoundingClientRect().left) *
                        30) /
                        e.currentTarget.clientWidth,
                    );
                }}
                onPointerMove={(e) => {
                  if (e.currentTarget.hasPointerCapture(e.pointerId))
                    seek(
                      ((e.clientX -
                        e.currentTarget.getBoundingClientRect().left) *
                        30) /
                        e.currentTarget.clientWidth,
                    );
                }}
              >
                <div className="ticks">
                  {Array.from({ length: 7 }, (_, i) => (
                    <code key={i}>00:{pad(i * 5)}</code>
                  ))}
                </div>
                <div className="clips">
                  {groups.map((v, i) => {
                    const Icon = icons[i];
                    return (
                      <div
                        key={i}
                        style={{ ...style(i), flex: starts[i + 1] - starts[i] }}
                        className={group === i ? "active" : ""}
                      >
                        <b>
                          <Icon />
                          {v[lang]}
                        </b>
                        {times.map(
                          (t, j) =>
                            t >= starts[i] &&
                            t < starts[i + 1] && (
                              <button
                                key={j}
                                title={
                                  i === 1 ? projects[j - 1].title : v[lang]
                                }
                                onClick={() => seek(t)}
                                aria-label={
                                  i === 1 ? projects[j - 1].title : v[lang]
                                }
                              >
                                {i === 1 ? pad(j) : null}
                              </button>
                            ),
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="wave">
                  <AudioLines />
                  {Array.from({ length: 300 }, (_, i) => (
                    <u
                      key={i}
                      style={{
                        height:
                          4 +
                          Math.abs(Math.sin(i * 22) * Math.cos(i * 0.11)) * 25,
                      }}
                    />
                  ))}
                </div>
                <i style={{ left: (time / 30) * 100 + "%" }} />
              </div>
            </div>
          </nav>
        </div>
      )}
      {progress < 100 && (
        <div className="intro">
          {s("render")} {progress}%
          <button onClick={() => R(100)}>{s("skip")}</button>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
