import { certs, internship, explore, visit, tech } from "./data";
import { useEffect, useState, useRef, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import {
  Clapperboard,
  Download,
  ArrowRight,
  ArrowLeft,
  X,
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
  ChevronRight,
  Globe,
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
  originalPortfolio,
  type Lang,
} from "./data";
import { sky } from "./sky";
sky(document.querySelector("canvas")!);
const icons = [UserRound, Layers, CodeXml, Award, GraduationCap, Mail];
const base = import.meta.env.BASE_URL;
const groupForClip = (i: number) =>
  i === 0 ? 0 : Math.max(1, i - projects.length + 1);
const groupCovers = [
  "portrait.webp",
  undefined,
  "shot2.jpg",
  "ai-week.png",
  "p11.jpg",
  "portrait.webp",
];
const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
const stamp = (t: number) => "00:00:" + pad(t) + ":" + pad((t * 30) % 30);
const style = (i: number) => ({ "--accent": colors[i] }) as CSSProperties;
function Gallery({
  images,
  title,
  lang,
  onBrowse,
}: {
  images: string[];
  title: string;
  lang: Lang;
  onBrowse: () => void;
}) {
  const [n, N] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef<[number, number] | null>(null);
  function move(delta: number) {
    onBrowse();
    N(i => (i + delta + images.length) % images.length);
  }
  const swipe = {
    onTouchStart(e: React.TouchEvent) {
      const t = e.touches[0];
      touch.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
    },
    onTouchEnd(e: React.TouchEvent) {
      if (!touch.current) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touch.current[0], dy = t.clientY - touch.current[1];
      touch.current = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)*1.5) move(dx < 0 ? 1 : -1);
    }
  };
  if (!images.length) return null;
  const src = (i: number) => base + images[i];
  return (
    <div className="gallery">
      <a href={src(n)} target="_blank" rel="noreferrer" {...swipe}
        aria-label={ui.enlarge[lang] + " · " + title}
        onClick={e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || !viewer.current?.showModal) return;
          e.preventDefault();
          onBrowse();
          viewer.current.showModal();
        }}>
        <img src={src(n)} alt={title + " " + (n + 1)} />
        <span className="expand"><Maximize /></span>
      </a>
      <div>
        {images.map((f, i) => (
          <button key={f} aria-pressed={n === i} onClick={() => {onBrowse(); N(i)}}>
            <img src={src(i)} alt={title + " " + (i + 1)} />
          </button>
        ))}
      </div>
      <dialog className="viewer" ref={viewer} aria-label={title} onKeyDown={e=>{
        e.stopPropagation();
        if(e.key==="ArrowLeft") move(-1);
        if(e.key==="ArrowRight") move(1);
      }}>
        <div><b>{title}</b><button aria-label={ui.exit[lang]} onClick={()=>viewer.current?.close()}><X /></button></div>
        <img {...swipe} src={src(n)} alt={title + " " + (n+1)} />
        <div>
          <button aria-label={ui.previousImage[lang]} onClick={()=>move(-1)}><ArrowLeft /></button>
          <code aria-live="polite">{pad(n+1)} / {pad(images.length)}</code>
          <button aria-label={ui.nextImage[lang]} onClick={()=>move(1)}><ArrowRight /></button>
        </div>
      </dialog>
    </div>
  );
}
function App() {
  const [opening, setOpening] = useState(true);
  const movie = useRef<HTMLVideoElement>(null);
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
    group = groupForClip(index);
  function seek(t: number) {
    setOpening(false);
    P(false);
    T(Math.max(0, Math.min(30, t)));
  }
  function step(d: number) {
    if (opening) {
      if (d > 0) seek(0);
      else if (movie.current) movie.current.currentTime = 0;
      return;
    }
    if (index === 0 && d < 0) return showFilm();
    seek(times[Math.max(0, index + d)] ?? 30);
  }
  function showFilm() {
    P(false);
    T(0);
    setOpening(true);
    if (movie.current) movie.current.currentTime = 0;
  }
  function toggle() {
    if (opening) {
      const video = movie.current;
      if (video?.paused) void video.play().catch(() => {});
      else video?.pause();
      return;
    }
    if (time >= 30) T(0);
    P(!playing);
  }
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    function stop() {
      if (mq.matches) {
        movie.current?.pause();
        P(false);
      }
    }
    mq.addEventListener("change", stop);
    return () => mq.removeEventListener("change", stop);
  }, []);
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
      if (e.target instanceof HTMLVideoElement || e.target instanceof HTMLInputElement) return;
      if (e.code === "Space" && !(e.target instanceof HTMLButtonElement)) {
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
    if (r) {
      const el = r.children[opening ? 0 : index + 1] as HTMLElement;
      if (el)
        r.scrollLeft =
          el.offsetLeft - r.offsetLeft - (r.clientWidth - el.clientWidth) / 2;
    }
  }, [index, simple, full, opening]);
  const film = (
    <div className="opening">
      <div className="film-player">
      {progress === 100 && (
        <video
          aria-label={s("film")}
          ref={movie}
          controls muted playsInline
          autoPlay={!simple && !matchMedia("(prefers-reduced-motion: reduce)").matches}
          poster={base + "shot0.jpg"}
          src={base + "film.mp4?v=2"}
          onEnded={() => {
            if (simple) return;
            seek(0);
            if (!matchMedia("(prefers-reduced-motion: reduce)").matches) P(true);
          }}
        />
      )}
      <div className="film-links">
        <a href={originalPortfolio} target="_blank" rel="noopener noreferrer">
          {s("original")} <ArrowUpRight />
        </a>
        {!simple && <button onClick={() => seek(0)}>{s("continue")} <ArrowRight /></button>}
      </div>
      </div>
      {!simple && (
        <div className="film-bio">
          <address><MapPin />{s("city")}</address>
          <h1>{s("role")}<em>.</em></h1>
          <p>{internship[lang]}</p>
          <button className="primary" onClick={() => seek(starts[1])}>
            {explore[lang]} <ArrowRight />
          </button>
          <div className="networks">
            {links.slice(2).map(([label, url]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                {label} <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
  function content(i: number) {
    const g = groupForClip(i),
      p = projects[i - 1],
      Icon = icons[g];
    return (
      <article key={i} style={style(g)} className={i ? "" : "hero"}>
        {i === 0 ? (
          <>
            <div className="portrait">
              {photo ? (
                <img
                  src={base + "portrait.webp"}
                  alt={name}
                  onError={(e) => {
                    if (e.currentTarget.src.endsWith("photo.jpg")) H(false);
                    else e.currentTarget.src = base + "photo.jpg";
                  }}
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
              {!simple && (
                <button className="explore" onClick={() => seek(starts[1])}>
                  {explore[lang]} <ArrowRight />
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <small>
              <Icon />
              {p?.category ? p.category[lang] : groups[g][lang]}{" "}
              {p && p.date[lang]}
            </small>
            <h2>{p?.title ?? groups[g][lang]}</h2>
            {p ? (
              <>
                <strong className="summary">{p.body[lang]}</strong>
                {p.url && (
                  <a
                    className="visit"
                    target="_blank"
                    rel="noreferrer"
                    href={p.url}
                  >
                    {visit[lang]} <ArrowUpRight />
                  </a>
                )}
                <div className="tech">{tech[p.title]}</div>
                <Gallery images={p.images} title={p.title} lang={lang} onBrowse={()=>P(false)} />
              </>
            ) : g === 5 ? (
              <>
                <p>{internship[lang]}</p>
                {links.map(([n, url]) => (
                  <a key={n} href={url}>
                    {n}
                    <ArrowUpRight />
                  </a>
                ))}
              </>
            ) : g === 3 ? (
              <div className="certs">
                {certs.map((c, k) => (
                  <a
                    key={c}
                    target="_blank"
                    rel="noreferrer"
                    href={base + c + ".pdf"}
                  >
                    <img src={base + c + ".png"} alt="" />
                    <div>
                      {rows[3][k][lang]}
                      <small>
                        {k < 3
                          ? "Simplilearn SkillUp"
                          : "Orange Digital Center"}{" "}
                        · PDF ↗
                      </small>
                    </div>
                  </a>
                ))}
              </div>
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
          {name.toUpperCase()}
        </b>
        <a href={simple ? "#editor" : "#simple"} className="view-switch" aria-label={s(simple ? "editor" : "simple")} title={s(simple ? "editor" : "simple")}>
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
        <main>{film}{times.map((_, i) => content(i))}</main>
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
                  aria-current={!opening && group === i}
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
            <div className="screen" data-scene={opening ? "film" : group}>
              {opening ? film : content(index)}
            </div>
            {!opening && <footer>
              <code>
                {pad(time / 60)}:{pad(time)} <span>/ 00:30</span>
              </code>
              <div>
                <button aria-label={s("prev")} onClick={() => step(-1)}>
                  <SkipBack />
                </button>
                <button
                  className="play"
                  aria-label={s(playing ? "pause" : "play") + " · " + s("timeline")}
                  title={s(playing ? "pause" : "play") + " · " + s("timeline")}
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
            </footer>}
          </section>
          <nav>
            {!opening && <input
              type="range"
              aria-label={s("timeline")}
              min="0"
              max="30"
              step=".01"
              value={time}
              onChange={(e) => seek(+e.target.value)}
              style={{
                background:
                  "linear-gradient(90deg,#ffb766 " +
                  (time / 30) * 100 +
                  "%,#ffffff38 0)",
              }}
            />}
            <div ref={rail} className="reel">
              <button title={s("film")} aria-current={opening} onClick={showFilm}>
                <img src={base + "shot0.jpg"} alt="" />
                <code>00:30</code>
                <b><Film /> {s("film")}</b>
              </button>
              {times.map((t, i) => {
                const p = projects[i - 1],
                  title = p?.title ?? groups[groupForClip(i)][lang],
                  cover = p?.images[0] ?? groupCovers[groupForClip(i)];
                return (
                  <button
                    key={i}
                    aria-current={!opening && i === index}
                    data-mark={title
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                    title={title}
                    onClick={() => seek(t)}
                  >
                    {cover && <img src={base + cover} alt="" />}
                    <code>{pad(i + 1)}</code>
                    <b>{title}</b>
                  </button>
                );
              })}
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
