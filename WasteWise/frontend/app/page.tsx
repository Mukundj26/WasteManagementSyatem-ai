"use client";
import { Chat, Tracking, Photo } from "./advanced";
import { translate } from "./languages";
import { Bot, LocateFixed } from "lucide-react";
import { useState as use, useEffect } from "react";
import {
  Leaf,
  LayoutDashboard,
  Route,
  ScanLine,
  Trash2,
  ClipboardList,
  Store,
  BrainCircuit,
  LogOut,
  ChevronRight,
  MapPin,
  Plus,
  RefreshCw,
  AlertTriangle,
  Truck,
  ArrowRight,
  Utensils,
  BookOpen,
  Download,
  Sun,
  Moon,
  Recycle,
  History,
  Clock,
  Activity,
  Camera,
  Users,
} from "lucide-react";
const sections = [
  "Overview",
  "Waste scanner",
  "Bin monitor",
  "Collection routes",
  "Service desk",
  "Marketplace",
  "Food records",
  "Model results",
  "Sorting guide",
  "Activity log",
  "EcoBot",
  "Live GPS",
  "Registered citizens",
];
const icons = [
  LayoutDashboard,
  ScanLine,
  Trash2,
  Route,
  ClipboardList,
  Store,
  Utensils,
  BrainCircuit,
  BookOpen,
  History,
  Bot,
  LocateFixed,
  Users,
];
const roles = ["Admin", "Admin 2", "Citizen", "Collector", "Recycler", "Super Admin"];
const pct = (x: number) => (100 * x).toFixed(1) + "%";
const color = (b: any) =>
  b.fill > 95 ? "#d94c3b" : b.fill > 80 ? "#df8c19" : "#148362";
const code = (i: number) => "B" + (101 + i);
const when = (h: number) =>
  "Day " +
  (1 + Math.floor(h / 24)) +
  " · " +
  String(h % 24).padStart(2, "0") +
  ":00";
const guide = [
  [
    "Food & fruit peels",
    "Wet • Organics collection",
    "ओला • अन्न व फळांच्या साली",
    "गीला • खाना और फलों के छिलके",
  ],
  [
    "Clean paper & cardboard",
    "Dry • Keep clean and dry",
    "सुका • स्वच्छ कागद व पुठ्ठा",
    "सूखा • साफ कागज़ और गत्ता",
  ],
  [
    "Plastic, metal & glass",
    "Dry • Check local acceptance",
    "सुका • स्थानिक नियम तपासा",
    "सूखा • स्थानीय नियम देखें",
  ],
  [
    "Sanitary items",
    "Separate sanitary collection",
    "स्वतंत्र सॅनिटरी कचरा संकलन",
    "अलग सैनिटरी कचरा संग्रह",
  ],
  [
    "Batteries, bulbs & paint",
    "Special care • Designated collection only",
    "विशेष कचरा संकलन केंद्र",
    "विशेष कचरा संग्रह केंद्र",
  ],
  [
    "Electronics & cables",
    "Authorized e-waste collection",
    "अधिकृत ई-कचरा केंद्र",
    "अधिकृत ई-कचरा केंद्र",
  ],
];
function Brand() {
  return (
    <h2 className="brand">
      <i>
        <Leaf />
      </i>
      WasteWise <small>AI</small>
    </h2>
  );
}
function Campus({
  t,
  bins,
  select,
  trip = [],
}: {
  t: any;
  bins: any[];
  select: (i: number) => void;
  trip?: number[];
}) {
  return (
    <svg
      viewBox="0 0 640 380"
      className="map"
      aria-label={t("Campus schematic")}
    >
      <defs>
        <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".85" fill="#cbdccc" />
        </pattern>
      </defs>
      <rect width="640" height="380" fill="url(#grid)" />
      <path
        d="M-40 305 Q95 285 65 410 M320 -10Q360 60 300 132 M460 390Q600 360 680 275"
        stroke="#c5dfb4"
        fill="none"
        strokeWidth="62"
      />
      <path
        d="M0 130H640M0 265H640M156 0V266M318 0V380M480 0V266M100 260V380M580 260V380"
        stroke="white"
        strokeWidth="17"
        fill="none"
      />
      {bins
        .filter((b) => b.id % 2 == 0)
        .map((b) => (
          <g key={b.id} transform={"translate(" + b.x + " " + b.y + ")"}>
            <rect
              x="-38"
              y="-29"
              width="108"
              height="59"
              rx="10"
              fill="#d1dcd4"
              stroke="#bccfc2"
            />
            <path d="M-26 -21H55V18H-26Z" fill="#e1e9e1" />
            <text
              x="16"
              y="45"
              fontSize="14"
              fontWeight="600"
              textAnchor="middle"
              fill="#345949"
            >
              {t(b.site)}
            </text>
          </g>
        ))}
      {trip.length > 0 && (
        <polyline
          points={[
            "18,190",
            ...trip.map((i) => bins[i].x + "," + bins[i].y),
            "18,190",
          ].join(" ")}
          fill="none"
          stroke="#1264ae"
          strokeWidth="4"
          strokeDasharray="8 4"
        />
      )}
      {bins.map((b) => (
        <g
          key={b.id}
          tabIndex={0}
          role="button"
          aria-label={t(code(b.id) + " " + b.site)}
          onKeyDown={(e) => e.key === "Enter" && select(b.id)}
          onClick={() => select(b.id)}
          style={{ cursor: "pointer" }}
          opacity={!trip.length || trip.includes(b.id) ? 1 : 0.27}
        >
          <title>
            {t(b.site)} • {t(b.stream)} • {t(b.fill)}%
          </title>
          <circle
            cx={b.x}
            cy={b.y}
            r="16"
            fill={color(b)}
            stroke="white"
            strokeWidth="2"
          />
          <text
            x={b.x}
            y={b.y + 4}
            textAnchor="middle"
            fontSize="12"
            fontWeight="bold"
            fill="white"
          >
            {t(
              trip.includes(b.id) ? trip.indexOf(b.id) + 1 : Math.round(b.fill),
            )}
          </text>
        </g>
      ))}
    </svg>
  );
}
export default function App() {
  const [s, S] = use<any>(),
    [demo, D] = use(false),
    [p, P] = use(0),
    [id, I] = use(1),
    [msg, M] = use(""),
    [dark, N] = use(false),
    [trips, T] = use<any[]>([]),
    [trip, R] = use(0),
    [lang, L] = use(1),
    [q, Q] = use(""),
    [pic, B] = use(""),
    [result, V] = use<any>(),
    [busy, W] = use(false),
    [register, G] = use(false),
    [type, Y] = use("Complaint"),
    [multi, setMulti] = use(false);
  const t = (v: any) => translate(v, lang);
  useEffect(() => {
    L(Number(localStorage.getItem("lang")) || 1);
  }, []);
  useEffect(() => {
    document.documentElement.lang = ["", "en", "mr", "hi"][lang];
  }, [lang]);
  const languages = (
    <select
      aria-label={t("Language")}
      className="language"
      value={lang}
      onChange={(e) => {
        localStorage.setItem("lang", e.target.value);
        L(+e.target.value);
      }}
    >
      <option value={1}>{t("English")}</option>
      <option value={2}>मराठी</option>
      <option value={3}>हिन्दी</option>
    </select>
  );
  useEffect(() => {
    if (!s || p !== 2) return;
    let open = true;
    const h = setInterval(async () => {
      try {
        const x = await api("state");
        if (open) S(x);
      } catch {}
    }, 10000);
    return () => {
      open = false;
      clearInterval(h);
    };
  }, [!!s, p]);

  async function api(path: string, data?: any) {
    const file = data instanceof FormData;
    const r = await fetch("/api/v1/" + path, {
      method: data ? "POST" : "GET",
      headers: {
        "X-WasteWise": "1",
        ...(file ? {} : { "Content-Type": "application/json" }),
      },
      body: file ? data : data ? JSON.stringify(data) : undefined,
    });
    if (!r.ok) {
      if (r.status === 401) S(null);
      const e = await r.json().catch(() => ({}));
      throw Error(
        typeof e.detail == "string" ? e.detail : "Check the submitted values",
      );
    }
    return r.json();
  }
  async function run(fn: () => Promise<any>, note = "") {
    if (busy) return;
    W(true);
    M("");
    try {
      await fn();
      M(note);
    } catch (e: any) {
      M(e.message);
    } finally {
      W(false);
    }
  }
  async function load() {
    S(await api("state"));
  }
  useEffect(() => {
    api("health").then((a) => D(a.demo));
    load().catch(() => S(null));
  }, []);
  useEffect(() => {
    if (msg) {
      let t = setTimeout(() => M(""), 4200);
      return () => clearTimeout(t);
    }
  }, [msg]);
  function go(i: number) {
    P(i);
    Q("");
    window.scrollTo(0, 0);
  }
  function sign(mode: string, data: any) {
    run(async () => {
      await api("auth/" + mode, data);
      await load();
      go(0);
    });
  }
  const toast = msg ? (
    <div role="status" className="toast" onClick={() => M("")}>
      {t(msg)}
    </div>
  ) : null;
  if (!s)
    return (
      <div className="login">
        {toast}
        <div className="pitch">
          <Brand />
          <div>
            <small>{t("01 / PUNE CAMPUS PILOT")}</small>
            <h1>
              {t("Sort smarter.")} <br />
              {t("Keep campus")} <br />
              <em>{t("cleaner.")}</em>
            </h1>
            <p>
              {t(
                "Identify materials, plan collections and follow every handover in one place.",
              )}{" "}
            </p>
          </div>
          <div className="row">
            <Recycle /> {t("Campus operations • WasteWise AI")}{" "}
          </div>
        </div>
        <section>
          {languages}
          <h1>{t(register ? "Create an account" : "Welcome back")}</h1>
          <p>
            {t(
              register
                ? "Register as a campus citizen."
                : "Sign in to your campus workspace.",
            )}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sign(
                register ? "register" : "login",
                Object.fromEntries(new FormData(e.currentTarget)),
              );
            }}
          >
            <label>
              {t("Email")}{" "}
              <input
                type="email"
                name="email"
                required
                placeholder={t("you@college.edu")}
              />
            </label>
            <label>
              {t("Password")}{" "}
              <input
                type="password"
                name="password"
                required
                minLength={10}
                placeholder={t("10 or more characters")}
              />
            </label>
            <button disabled={busy}>
              {t(register ? "Register" : "Sign in")} <ArrowRight />
            </button>
          </form>
          <button className="link" onClick={() => G(!register)}>
            {t(
              register
                ? "Already registered? Sign in"
                : "Create a citizen account",
            )}
          </button>
          {demo && (
            <>
              <hr />
              <h3>{t("Explore the local demo")}</h3>
              <p>{t("Choose a role to try the shared simulation.")}</p>
              <div className="row">
                {roles.map((x) => (
                  <button
                    key={x}
                    className="outline"
                    onClick={() => sign("demo", { role: x })}
                  >
                    {t(x)}
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    );
  const admin = s.role.includes("Admin"),
    bins: any[] = s.bins,
    b = bins[id],
    jobs: any[] = s.jobs,
    rank = [...bins].sort((a, b) => b.fill - a.fill),
    mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
  function action(op: string, data: any = {}, note = "Saved") {
    run(async () => {
      await api("actions/" + op, data);
      T([]);
      await load();
    }, note);
  }
  function select(i: number) {
    I(i);
    go(2);
  }
  function report(i: number) {
    I(i);
    Y("Complaint");
    go(4);
  }
  function download() {
    const csv = [
      "bin,site,stream,source,fill_percent,forecast_1h,forecast_3h,forecast_6h",
      ...bins.map((x) =>
        [code(x.id), x.site, x.stream, x.source, x.fill, ...x.future].join(","),
      ),
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "campus-bins.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  const row = (x: any) => (
    <button
      className={"bin " + (p === 2 && id === x.id ? "selected" : "")}
      key={x.id}
      onClick={() => select(x.id)}
    >
      <i style={{ color: color(x) }}>
        <Trash2 />
      </i>
      <span>
        <b>{t(x.site)}</b>
        <small>
          {t(code(x.id))} · {t(x.stream)}
        </small>
      </span>
      <strong style={{ color: color(x) }}>{t(x.fill)}%</strong>
      <ChevronRight />
    </button>
  );
  const metrics = s.metrics;
  return (
    <div className={"shell " + (dark ? "dark" : "")}>
      {toast}
      <aside>
        <Brand />
        <small>{t("WORKSPACE")}</small>
        <nav>
          {sections.map((name, i) => {
            const Icon = icons[i];
            return (!admin && [6, 9, 12].includes(i)) ||
              (i === 11 && !admin && s.role !== "Collector") ? null : (
              <button
                key={i}
                className={p === i ? "on" : ""}
                onClick={() => go(i)}
              >
                <Icon />
                {t(name)}
              </button>
            );
          })}
        </nav>
        <div className="account">
          <b>{t(s.role)}</b>
          <a href="/source.zip">{t("Source code")}</a>
          <small>{s.user}</small>
          <button
            onClick={() =>
              run(async () => {
                await api("logout", {});
                V(null);
                B("");
                T([]);
                S(null);
              })
            }
          >
            <LogOut /> {t("Sign out")}{" "}
          </button>
        </div>
      </aside>
      <main>
        <header>
          <div className="row">
            <MapPin /> {t("Pune campus")}{" "}
            <span className="pill">
              {t(
                bins.some((x) => x.source === "ESP32")
                  ? "Mixed sources"
                  : "Simulation",
              )}
            </span>
          </div>
          <div className="row">
            {languages}
            <Clock />
            {t(when(s.hour))}
            <button title={t("Refresh")} onClick={() => run(load, "Updated")}>
              <RefreshCw />
            </button>
            <button title={t("Toggle theme")} onClick={() => N(!dark)}>
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>
        </header>
        <article>
          <div className="split">
            <div>
              <h1>{t(p === 0 ? "Campus overview" : sections[p])}</h1>
              <p>
                {t(
                  [
                    "Monitor bin capacity and coordinate collections.",
                    "Single item or YOLO multi-object scan",
                    "Select a bin to inspect its forecast.",
                    "Compare priority order with optimized trips.",
                    "Follow complaints and pickups from submission to handover.",
                    "Local listings • No real payments",
                    "Record canteen demand in kilograms.",
                    "Measured evaluation on a held-out dataset.",
                    "Local reference • Confirm campus rules before disposal.",
                    "Recent campus operations",
                    "Campus sorting assistant",
                    "Location sharing is optional.",
                  ][p],
                )}
              </p>
            </div>
            <div className="row">
              {p === 0 && (
                <button className="outline" onClick={download}>
                  <Download /> {t("Export CSV")}{" "}
                </button>
              )}
              {(p === 0 || p === 2) && admin ? (
                <button
                  onClick={() =>
                    action("advance", { id: 1 }, "Advanced one simulated hour")
                  }
                >
                  <Clock /> {t("Advance 1h")}{" "}
                </button>
              ) : (
                p !== 4 && (
                  <button onClick={() => report(id)}>
                    <Plus /> {t("New request")}{" "}
                  </button>
                )
              )}
            </div>
          </div>
          {p === 0 && (
            <>
              <div className="stats">
                {[
                  ["Total bins", 20, Trash2, "10 collection points"],
                  [
                    "Average fill",
                    Math.round(mean(bins.map((x) => x.fill))) + "%",
                    Activity,
                    "Across all bins",
                  ],
                  [
                    "Near capacity",
                    bins.filter((x) => x.fill > 80).length,
                    AlertTriangle,
                    "Over 80% full",
                  ],
                  [
                    s.role === "Citizen" ? "Eco points" : "Open requests",
                    s.role === "Citizen"
                      ? s.points
                      : jobs.filter(
                          (j) => !["Resolved", "Accepted"].includes(j.status),
                        ).length,
                    ClipboardList,
                    s.role === "Citizen"
                      ? "Verified activities"
                      : "In your workspace",
                  ],
                ].map(([name, val, Icon, txt]: any, i) => (
                  <section key={name}>
                    <div className="split">
                      {t(name)}
                      <i>
                        <Icon />
                      </i>
                    </div>
                    <strong>{t(val)}</strong>
                    <small>{t(txt)}</small>
                  </section>
                ))}
              </div>
              <div className="cols">
                <section>
                  <div className="split">
                    <h2>{t("Campus map")}</h2>
                    <button className="link" onClick={() => go(3)}>
                      {t("Plan route")} <ArrowRight />
                    </button>
                  </div>
                  <Campus t={t} bins={bins} select={select} />
                  <div className="row legend">
                    <span>{t("● Up to 80%")}</span>
                    <span>{t("● High")}</span>
                    <span>{t("● Critical")}</span>{" "}
                    {t("Schematic · Fill %")}{" "}
                  </div>
                </section>
                <section>
                  <div className="split">
                    <h2>{t("Collection priority")}</h2>
                    <button className="link" onClick={() => go(2)}>
                      {t("View all")}{" "}
                    </button>
                  </div>
                  {t(rank.slice(0, 5).map(row))}
                </section>
              </div>
              <section>
                <div className="split">
                  <h2>{t("Average fill forecast")}</h2>
                  <small>{t("Linear model · Simulated campus")}</small>
                </div>
                {["Now", "+1 hour", "+3 hours", "+6 hours"].map((k, i) => {
                  const v = mean(
                    bins.map((x) => (i ? x.future[i - 1] : x.fill)),
                  );
                  return (
                    <div className="bar" key={k}>
                      {t(k)}
                      <progress value={v} max="100" />
                      <b>{t(v.toFixed(1))}%</b>
                    </div>
                  );
                })}
              </section>
            </>
          )}
          {p === 1 && (
            <div className="cols">
              <section>
                <div className="row">
                  {["Single item", "Multiple objects"].map((name, i) => (
                    <button
                      key={name}
                      className={multi === !!i ? "" : "outline"}
                      disabled={busy}
                      onClick={() => {
                        setMulti(!!i);
                        B("");
                        V(null);
                      }}
                    >
                      {t(name)}
                    </button>
                  ))}
                </div>
                <h2>{t(multi ? "YOLOv10" : "Identify an item")}</h2>
                <p>
                  {t(
                    multi
                      ? "Find supported everyday objects. Object labels do not confirm material."
                      : "Photograph one clean item on a plain surface. Avoid private details.",
                  )}
                </p>
                <label className="upload">
                  {pic ? <Photo url={pic} result={result} t={t} /> : <Camera />}
                  {t("Choose photo or open camera")}{" "}
                  <input
                    hidden
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const fd = new FormData();
                      fd.append("image", f);
                      B(URL.createObjectURL(f));
                      V(null);
                      run(async () => {
                        V(await api(multi ? "detect" : "scan", fd));
                        await load();
                      });
                      e.target.value = "";
                    }}
                  />
                </label>
                {busy ? (
                  t("Analyzing…")
                ) : result?.items ? (
                  <>
                    {!result.items.length && (
                      <p>{t("No supported objects detected")}</p>
                    )}
                    {result.items.map((item: any, i: number) => (
                      <div className="item" key={i}>
                        <b>
                          {t(i + 1)}. {t(item.label)} · {t(pct(item.score))}
                        </b>
                        <p>{t(item.guide)}</p>
                      </div>
                    ))}
                  </>
                ) : (
                  result && (
                    <>
                      <h2>
                        {result.score < 0.7 ? t("Uncertain • ") : ""}
                        {t(result.label)} · {t(pct(result.score))}
                      </h2>
                      <p>
                        {t(
                          result.score < 0.7 || result.label === "trash"
                            ? "Check manually with campus staff."
                            : "Possible dry material. Check cleanliness and local acceptance.",
                        )}
                      </p>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          action("feedback", {
                            id: result.id,
                            text: new FormData(e.currentTarget).get("label"),
                          });
                        }}
                      >
                        <input
                          required
                          name="label"
                          placeholder={t("Correct the label")}
                        />
                        <button>{t("Save correction")}</button>
                      </form>
                    </>
                  )
                )}
              </section>
              <section>
                <h2>{t("Single item history")}</h2>
                <p>
                  {t(
                    "Model scores are uncalibrated. Food, batteries and other unseen items can be misclassified even at high scores. Images are discarded after analysis.",
                  )}{" "}
                </p>
                {s.scans.map((x: any) => (
                  <div key={x.id} className="item">
                    {t(x.label)} · {t(pct(x.score))}{" "}
                    {t(x.feedback && "→ " + x.feedback)}
                  </div>
                ))}
                <button className="link" onClick={() => go(7)}>
                  {t("View model results →")}{" "}
                </button>
              </section>
            </div>
          )}
          {p === 2 && (
            <div className="cols">
              <section>
                <h2>
                  {t(code(id))} · {t(b.site)} / {t(b.stream)}
                </h2>
                <p>
                  {t(b.source)} {t("• 100 L bin")}
                </p>
                {b.source === "ESP32" && (
                  <div>
                    <b>
                      {t(b.cm)} {t("cm ·")}{" "}
                      {t(
                        Date.now() / 1000 - b.received > 120
                          ? "Stale"
                          : "Online",
                      )}
                    </b>
                    <p>{t(new Date(b.received * 1000).toLocaleString())}</p>
                  </div>
                )}
                <h1 style={{ color: color(b) }}>
                  {t(b.fill)}
                  {t("% full")}
                </h1>
                <progress value={b.fill} max={100} />
                <p>
                  {t("Estimated full in")} {t(b.eta ?? "over 24")}{" "}
                  {t("hours without collection.")}{" "}
                </p>
                {[1, 3, 6].map((h, i) => (
                  <div className="bar" key={h}>
                    +{t(h)}
                    {t("h")}
                    <progress max={100} value={b.future[i]} />
                    {t(b.future[i])}%
                  </div>
                ))}
                <button onClick={() => report(id)}>
                  {t("Report this bin")}
                </button>
                {admin && (
                  <>
                    <hr />
                    <form
                      key={id}
                      onSubmit={(e) => {
                        e.preventDefault();
                        action("reading", {
                          id,
                          value: Number(
                            new FormData(e.currentTarget).get("value"),
                          ),
                        });
                      }}
                    >
                      <label>
                        {t("Manual fill %")}{" "}
                        <input
                          name="value"
                          type="number"
                          step=".1"
                          min="0"
                          max="100"
                          defaultValue={b.fill}
                          required
                        />
                      </label>
                      <button>{t("Update reading")}</button>
                    </form>
                    <p>{t("Advance all simulated readings")}</p>
                    <div className="row">
                      {[3, 6, 24].map((h) => (
                        <button
                          key={h}
                          className="outline"
                          onClick={() => action("advance", { id: h })}
                        >
                          +{t(h)}
                          {t("h")}{" "}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </section>
              <section>
                <input
                  value={q}
                  placeholder={t("Filter by site, stream or ID")}
                  onChange={(e) => Q(e.target.value)}
                />
                <div className="scroll">
                  {t(
                    rank
                      .filter((x) =>
                        (t(x.site) + t(x.stream) + code(x.id))
                          .toLowerCase()
                          .includes(q.toLowerCase()),
                      )
                      .map(row),
                  )}
                </div>
              </section>
            </div>
          )}
          {p === 3 && (
            <div className="cols">
              <section>
                <Campus
                  t={t}
                  bins={bins}
                  select={select}
                  trip={trips[trip]?.ids}
                />
                <p>
                  {t(
                    "West depot • Numbered stops • Straight-line schematic units. Each 100 L bin contributes its current volume. Wet and dry trips are separate.",
                  )}{" "}
                </p>
                {trips.map((x, i) => (
                  <button
                    key={i}
                    className={"bin " + (trip === i ? "selected" : "")}
                    onClick={() => R(i)}
                  >
                    <Truck />
                    {t(x.stream)} · {t(x.load)} {t("L ·")}{" "}
                    {t(x.ids.map(code).join(" → "))}
                  </button>
                ))}
              </section>
              <section>
                <h2>{t("Plan a collection")}</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const data = new FormData(e.currentTarget);
                    run(async () => {
                      const a = await api(
                        "routes?capacity=" +
                          data.get("capacity") +
                          "&limit=" +
                          data.get("limit"),
                      );
                      T(a);
                      R(0);
                      if (!a.length) throw Error("No bins at that threshold");
                    });
                  }}
                >
                  <label>
                    {t("Vehicle capacity (L)")}{" "}
                    <input
                      type="number"
                      min="100"
                      max="1000"
                      defaultValue="250"
                      name="capacity"
                      required
                    />
                  </label>
                  <label>
                    {t("Minimum fill (%)")}{" "}
                    <input
                      type="number"
                      min="1"
                      max="100"
                      defaultValue="75"
                      name="limit"
                      required
                    />
                  </label>
                  <button>{t("Optimize trips")}</button>
                </form>
                {trips.length > 0 && (
                  <>
                    <h2>
                      {t("Trip")} {t(trip + 1)}
                    </h2>
                    <p>{t("Priority order → shortest order")}</p>
                    <h1>
                      {t(trips[trip].before)} → {t(trips[trip].after)}
                    </h1>
                    <p>
                      {t(
                        "Trips grouped by fill priority and capacity. Each trip is optimized separately.",
                      )}{" "}
                    </p>
                  </>
                )}
              </section>
            </div>
          )}
          {p === 4 && (
            <div className="cols">
              <section>
                <h2>
                  {t("Requests (")}
                  {t(jobs.length)})
                </h2>
                {!jobs.length && <p>{t("No requests for your role yet.")}</p>}
                {jobs.map((j) => {
                  const next =
                    admin && ["Submitted", "Reopened"].includes(j.status)
                      ? "Assigned"
                      : s.role === "Collector" && j.status === "Assigned"
                        ? "Collected"
                        : s.role === "Recycler" &&
                            j.kind === "Pickup" &&
                            j.status === "Collected"
                          ? "Accepted"
                          : admin &&
                              j.kind === "Complaint" &&
                              j.status === "Collected"
                            ? "Resolved"
                            : s.user === j.owner && j.status === "Resolved"
                              ? "Reopened"
                              : "";
                  return (
                    <div key={j.id} className="item">
                      <div className="split">
                        <b>
                          #{t(j.id)} · {t(j.kind)}
                        </b>
                        <span className="pill">{t(j.status)}</span>
                      </div>
                      <p>{j.text}</p>
                      <small>
                        {t(bins[j.bin].site)} · {t(code(j.bin))} ·{" "}
                        {t(when(j.hour))} ·{t(" ")}
                        {t(j.kg)} {t("kg")}{" "}
                      </small>
                      {next && (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            action(next, {
                              id: j.id,
                              value: Number(
                                new FormData(e.currentTarget).get("weight"),
                              ),
                            });
                          }}
                        >
                          {next === "Collected" && (
                            <input
                              name="weight"
                              placeholder={t("Collected kg")}
                              required
                              type="number"
                              step=".01"
                              min="0"
                            />
                          )}
                          <button>
                            {t(
                              (
                                {
                                  Assigned: "Assign to collector",
                                  Collected: "Confirm collection",
                                  Accepted: "Confirm acceptance",
                                  Resolved: "Resolve",
                                  Reopened: "Reopen",
                                } as any
                              )[next],
                            )}
                          </button>
                        </form>
                      )}
                    </div>
                  );
                })}
              </section>
              <section>
                <h2>{t("New request")}</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.currentTarget);
                    action(
                      type,
                      {
                        id,
                        text: [d.get("details"), d.get("date")]
                          .filter(Boolean)
                          .join(" • "),
                      },
                      "Request submitted",
                    );
                  }}
                >
                  <select value={type} onChange={(e) => Y(e.target.value)}>
                    <option value="Complaint">{t("Complaint")}</option>
                    <option value="Pickup">{t("Pickup")}</option>
                  </select>
                  <select value={id} onChange={(e) => I(+e.target.value)}>
                    {bins.map((x) => (
                      <option key={x.id} value={x.id}>
                        {t(x.site)} · {t(x.stream)} · {t(code(x.id))}
                      </option>
                    ))}
                  </select>
                  <textarea
                    name="details"
                    required
                    maxLength={280}
                    placeholder={t(
                      type === "Complaint"
                        ? "Describe the bin issue"
                        : "Describe material and quantity",
                    )}
                  />
                  {type === "Pickup" && (
                    <label>
                      {t("Preferred time")}{" "}
                      <input name="date" type="datetime-local" required />
                    </label>
                  )}
                  <button>{t("Submit request")}</button>
                </form>
                <p>
                  {t(
                    "Assignment goes to the shared collector queue. Admins close collected complaints. Recyclers confirm pickups.",
                  )}{" "}
                </p>
              </section>
            </div>
          )}
          {p === 5 && (
            <div className="cols">
              <section>
                <h2>{t("Recyclable materials")}</h2>
                {!s.offers.length && (
                  <p>{t("No listings yet. Add the first material.")}</p>
                )}
                {s.offers.map((x: any) => (
                  <div key={x.id} className="item">
                    {x.material} · ₹{t(x.price)} · {t(x.status)}
                    {x.status === "Available" && s.role === "Recycler" && (
                      <button onClick={() => action("reserve", { id: x.id })}>
                        {t("Reserve")}{" "}
                      </button>
                    )}
                  </div>
                ))}
              </section>
              <section>
                <h2>{t("List a material")}</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.currentTarget);
                    action("offer", {
                      text: d.get("material"),
                      value: +String(d.get("price")),
                    });
                  }}
                >
                  <input
                    required
                    name="material"
                    placeholder={t("Material and quantity")}
                  />
                  <input
                    required
                    type="number"
                    min="1"
                    name="price"
                    placeholder={t("Asking price (₹)")}
                  />
                  <button>{t("List for recycling")}</button>
                </form>
              </section>
            </div>
          )}
          {p === 6 && admin && (
            <div className="cols">
              <section>
                <h2>{t("Next meal estimate")}</h2>
                <h1>
                  {t(
                    s.food.length
                      ? mean(
                          s.food.slice(0, 7).map((x: any) => x.used),
                        ).toFixed(1) + " kg"
                      : "No records",
                  )}
                </h1>
                <p>
                  {t("Average consumption over up to seven recent entries.")}
                </p>
                {s.food.map((x: any, i: number) => (
                  <div className="item" key={i}>
                    {t(when(x.hour))} · {t(x.prepared)} {t("kg prepared ·")}
                    {t(" ")}
                    {t((x.prepared - x.used).toFixed(1))} {t("kg left")}{" "}
                  </div>
                ))}
              </section>
              <section>
                <h2>{t("Add meal")}</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.currentTarget);
                    action("food", {
                      value: Number(d.get("prepared")),
                      amount: Number(d.get("used")),
                    });
                  }}
                >
                  {["prepared", "used"].map((x) => (
                    <input
                      key={x}
                      name={x}
                      type="number"
                      step=".1"
                      min="0"
                      required
                      placeholder={t("Kilograms " + x)}
                    />
                  ))}
                  <button>{t("Save meal")}</button>
                </form>
              </section>
            </div>
          )}
          {p === 7 && (
            <div className="cols">
              <section>
                <h2>{t("Waste classification")}</h2>
                <h1>{t(pct(metrics.report.accuracy))}</h1>
                <p>
                  {t("TrashNet test accuracy ·")} {t(metrics.test)}{" "}
                  {t(
                    "photos. Frozen MobileNetV2 encoder with a trained logistic regression head. Exact duplicates removed. Similar backgrounds may inflate results.",
                  )}{" "}
                </p>
                <h3>{t("F1 by category")}</h3>
                {metrics.labels.map((k: string) => (
                  <div className="bar" key={k}>
                    {t(k)}
                    <progress value={metrics.report[k]["f1-score"]} max="1" />
                    {t(pct(metrics.report[k]["f1-score"]))}
                  </div>
                ))}
                <p>
                  {t(metrics.training)} {t("training ·")}{" "}
                  {t(metrics.validation)} {t("validation ·")} {t(metrics.test)}{" "}
                  {t("test")}{" "}
                </p>
              </section>
              <section>
                <h2>{t("Hourly fill prediction")}</h2>
                <h1>
                  {t(s.mae)} {t("pp")}
                </h1>
                <p>
                  {t(
                    "Mean absolute error in percentage points for hourly growth. Linear regression trained on 75 simulated days and evaluated on the next 15. Longer horizon forecasts add hourly predictions until full.",
                  )}{" "}
                </p>
                <p>
                  {t(
                    "These results do not establish performance on real bins. Test with dated campus readings before relying on forecasts.",
                  )}{" "}
                </p>
              </section>
            </div>
          )}
          {p === 8 && (
            <section>
              <div className="row">
                {["English", "मराठी", "हिन्दी"].map((x, i) => (
                  <button
                    className={lang === i + 1 ? "" : "outline"}
                    onClick={() => {
                      L(i + 1);
                      localStorage.setItem("lang", String(i + 1));
                    }}
                    key={x}
                  >
                    {t(x)}
                  </button>
                ))}
              </div>
              <input
                value={q}
                placeholder={t("Search materials")}
                onChange={(e) => Q(e.target.value)}
              />
              {guide
                .filter((g) =>
                  g.join(" ").toLowerCase().includes(q.toLowerCase()),
                )
                .map((g) => (
                  <div key={g[0]} className="item">
                    <b>{t(g[0])}</b>
                    <p>{t(g[lang])}</p>
                  </div>
                ))}
            </section>
          )}
          {p === 9 && admin && (
            <section>
              {t(!s.log.length && "No changes yet.")}
              {s.log.map((x: any, i: number) => (
                <div key={i} className="item">
                  {t(when(x.hour))} · {x.user} · {t(x.action)}
                </div>
              ))}
            </section>
          )}
          {p === 10 && <Chat api={api} t={t} lang={lang} />}
          {p === 11 && (admin || s.role === "Collector") && (
            <Tracking demo={demo} api={api} role={s.role} t={t} />
          )}
          {p === 12 && admin && (
            <section>
              <div className="split">
                <h2>{t("Registered citizens")}</h2>
                <small>
                  {t(s.citizens?.length || 0)} {t("accounts")}
                </small>
              </div>
              {!s.citizens?.length && (
                <p>{t("No citizen accounts have been registered.")}</p>
              )}
              {s.citizens?.map((citizen: any) => (
                <div className="item" key={citizen.email}>
                  <div className="split">
                    <b>{citizen.email}</b>
                    <small>{t(citizen.account)}</small>
                  </div>
                  <p>
                    {t("Eco points")}: {citizen.points} ·{" "}
                    {t("Open requests")}: {citizen.open_requests}
                  </p>
                </div>
              ))}
            </section>
          )}
        </article>
      </main>
    </div>
  );
}
