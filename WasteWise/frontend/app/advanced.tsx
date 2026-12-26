import { useState, useEffect } from "react";
export function Chat({ api, lang, t }: any) {
  const [rows, set] = useState<any[]>([]),
    [busy, wait] = useState(false);
  return (
    <section>
      <h2>EcoBot</h2>
      <p>
        {t(
          "Ask about sorting or scheduling. Local AI needs Ollama. Avoid personal details.",
        )}
      </p>
      {rows.map((x, i) => (
        <div key={i} className="item">
          <b>{x.question}</b>
          <p>{x.text}</p>
          <span className="pill">
            {t(x.generated ? "Generated with Ollama" : "Offline guide")}
          </span>
          {x.generated && (
            <p>
              {t("Guide")} · {x.reference}
            </p>
          )}
        </div>
      ))}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy) return;
          const el = e.currentTarget;
          const question = String(new FormData(el).get("question")).trim();
          if (!question) return;
          wait(true);
          try {
            const data = await api("chat", { lang, text: question });
            set((prev) => [...prev, { question, ...data }]);
            el.reset();
          } catch {
            set((prev) => [
              ...prev,
              { question, text: t("Connection failed") },
            ]);
          } finally {
            wait(false);
          }
        }}
      >
        <textarea
          name="question"
          required
          maxLength={600}
          placeholder={t("Where do I put a bottle?")}
        />
        <button disabled={busy}>{t(busy ? "Thinking…" : "Ask EcoBot")}</button>
      </form>
      <button className="link" onClick={() => set([])}>
        {t("Clear conversation")}
      </button>
    </section>
  );
}
export function Tracking({ demo, api, t, role }: any) {
  const [active, toggle] = useState(false),
    [all, show] = useState<any[]>([]),
    [err, error] = useState("");
  useEffect(() => {
    let open = true;
    const load = async () => {
      try {
        const a = await api("gps");
        if (open) show(a);
      } catch {
        if (open) {
          show([]);
          error("Connection failed");
        }
      }
    };
    load();
    const h = setInterval(load, 5000);
    return () => {
      open = false;
      clearInterval(h);
    };
  }, []);
  useEffect(() => {
    if (!active) return;
    let last = 0,
      closed = false,
      queue = Promise.resolve();
    function stop() {
      closed = true;
      toggle(false);
      show([]);
      fetch("/api/v1/gps/stop", {
        method: "POST",
        headers: { "X-WasteWise": "1" },
        keepalive: true,
      }).catch(() => {});
    }
    if (!navigator.geolocation) {
      error("Location unavailable");
      toggle(false);
      return;
    }
    const watch = navigator.geolocation.watchPosition(
      ({ coords }) => {
        if (closed || Date.now() - last < 4500) return;
        last = Date.now();
        queue = queue.then(async () => {
          if (closed) return;
          const { latitude: lat, longitude: lon, accuracy } = coords;
          try {
            await api("gps", { lat, lon, accuracy });
            if (closed) stop();
            else show(await api("gps"));
          } catch {
            error("Connection failed");
            stop();
          }
        });
      },
      () => {
        error("Location unavailable");
        stop();
      },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 25000 },
    );
    window.addEventListener("pagehide", stop);
    return () => {
      navigator.geolocation.clearWatch(watch);
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, [active]);
  return (
    <section>
      <h2>{t("Live locations")}</h2>
      {demo && <p>{t("Demo roles are shared. Use test coordinates only.")}</p>}
      <p>
        {t(
          "Only collectors and administrators can view shared positions. Updates expire after 90 seconds. Leaving this page stops sharing.",
        )}
      </p>
      {role === "Collector" && (
        <button
          onClick={() => {
            error("");
            toggle(!active);
          }}
        >
          {t(active ? "Stop sharing" : "Share my location")}
        </button>
      )}
      <p>{t(err)}</p>
      {!all.length && <p>{t("No current positions")}</p>}
      {all.map((x) => (
        <div className="item" key={x.collector}>
          <b>{x.collector}</b>
          <p>
            {x.lat.toFixed(5)}, {x.lon.toFixed(5)} · ±{Math.round(x.accuracy)} m
            · {new Date(x.at * 1000).toLocaleTimeString()}
          </p>
          <a
            className="link"
            target="_blank"
            rel="noopener noreferrer"
            href={
              "https://www.openstreetmap.org/?mlat=" +
              x.lat +
              "&mlon=" +
              x.lon +
              "#map=17/" +
              x.lat +
              "/" +
              x.lon
            }
          >
            {t("Open in OpenStreetMap")} ↗
          </a>
        </div>
      ))}
    </section>
  );
}
export function Photo({ url, result, t }: any) {
  return (
    <>
      <div className="photo">
        <img src={url} alt={t("Selected waste")} />
        {result?.items?.map(({ box }: any, i: number) => (
          <span
            key={i}
            style={{
              left: box[0] * 100 + "%",
              top: box[1] * 100 + "%",
              width: (box[2] - box[0]) * 100 + "%",
              height: (box[3] - box[1]) * 100 + "%",
            }}
          >
            <b>{i + 1}</b>
          </span>
        ))}
      </div>
    </>
  );
}
