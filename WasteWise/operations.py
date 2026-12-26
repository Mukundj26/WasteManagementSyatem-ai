"""Synthetic campus dynamics, chronological regression and small capacity-aware tours."""

import random, math, numpy as np
from functools import lru_cache

sites = [
    "Canteen",
    "AIML block",
    "Library",
    "Hostel",
    "Main gate",
    "Auditorium",
    "Computer lab",
    "Sports ground",
    "Parking",
    "Admin block",
]
points = [
    (94, 75),
    (235, 63),
    (396, 87),
    (550, 57),
    (67, 204),
    (212, 188),
    (362, 204),
    (532, 210),
    (176, 320),
    (450, 317),
]


def features(i, h):
    return [
        1,
        i % 2,
        i // 2 == 0,
        i // 2 == 3,
        8 <= h % 24 <= 17,
        12 <= h % 24 <= 14,
        h // 24 % 7 < 5,
    ]


def growth(i, h):
    a, b, c, d, e, f, g = features(i, h)
    return max(
        0.2,
        random.Random(i + h * 100).gauss(
            1 + b + 3 * c + d + 4 * e + 4 * f + 2 * g, 1.4
        ),
    )


def fit():
    X = []
    y = []
    for h in range(90 * 24):
        for i in range(20):
            X.append(features(i, h))
            y.append(growth(i, h))
    X = np.asarray(X)
    y = np.asarray(y)
    k = 75 * 24 * 20
    w = np.linalg.lstsq(X[:k], y[:k], rcond=None)[0]
    return w, round(float(abs(X[k:] @ w - y[k:]).mean()), 2)


weights, mae = fit()


def rate(i, h):
    return float(features(i, h) @ weights)


def initial():
    return dict(
        hour=12,
        bins=[
            dict(
                id=i,
                site=sites[i // 2],
                stream=["Dry", "Wet"][i % 2],
                fill=f,
                x=points[i // 2][0] + (i % 2) * 32,
                y=points[i // 2][1],
                source="Simulation",
            )
            for i, f in enumerate(
                [
                    84,
                    98,
                    40,
                    54,
                    62,
                    23,
                    94,
                    72,
                    29,
                    56,
                    63,
                    83,
                    12,
                    49,
                    32,
                    79,
                    52,
                    20,
                    87,
                    71,
                ]
            )
        ],
        jobs=[],
        scans=[],
        offers=[],
        food=[],
        log=[],
        history=[],
    )


def forecast(b, h):
    values = []
    v = b["fill"]
    for t in range(24):
        v += rate(b["id"], h + t)
        values.append(min(100, round(v, 1)))
    return dict(
        **b,
        future=[values[i] for i in [0, 2, 5]],
        eta=(
            0
            if b["fill"] >= 100
            else next((i + 1 for i, x in enumerate(values) if x >= 100), None)
        )
    )


def advance(s, n):
    for _ in range(n):
        for b in s["bins"]:
            if b["source"] == "ESP32":
                continue
            b["fill"] = min(100, round(b["fill"] + growth(b["id"], s["hour"]), 1))
            b["source"] = "Simulation"
        s["hour"] += 1
        s["history"] = (
            s["history"] + [round(sum(b["fill"] for b in s["bins"]) / 20, 1)]
        )[-48:]


def routes(bins, capacity, limit):
    # Optimize every trip exactly over its selected stops. Depot is the west entrance.
    loc = {b["id"]: (b["x"], b["y"]) for b in bins}
    loc[-1] = (18, 190)

    def d(i, j):
        return math.dist(loc[i], loc[j])

    def length(p):
        return round(sum(d(i, j) for i, j in zip([-1] + p, p + [-1])))

    @lru_cache(None)
    def search(i, remaining):
        if not remaining:
            return d(i, -1), []
        return min(
            (cost + d(i, j), [j] + path)
            for j in remaining
            for cost, path in [search(j, tuple(x for x in remaining if x != j))]
        )

    result = []
    for stream in ["Dry", "Wet"]:
        todo = sorted(
            [b for b in bins if b["stream"] == stream and b["fill"] >= limit],
            key=lambda b: -b["fill"],
        )
        while todo:
            p = []
            load = 0
            for b in todo[:]:
                if load + b["fill"] <= capacity:
                    load += b["fill"]
                    p.append(b["id"])
                    todo.remove(b)
            seq = search(-1, tuple(p))[1]
            result.append(
                dict(
                    stream=stream,
                    ids=seq,
                    load=round(load, 1),
                    before=length(p),
                    after=length(seq),
                )
            )
    return result
