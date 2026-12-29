export function createGlobe(canvas) {
  const ctx = canvas.getContext("2d");
  const W = 460,
    mid = 230,
    pi = Math.PI,
    tau = 2 * pi,
    rad = pi / 180,
    { sin, cos, sqrt } = Math;
  let seed = 51092;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const stars = Array.from({ length: 186 }, () => [
    random() * W,
    random() * W,
    random() * 1.25,
    random() * 6,
  ]);
  function spot(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
  }
  function halo(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    spot(x, y, r, g);
  }
  function line(x1, y1, x2, y2, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  function sky(t) {
    ctx.clearRect(0, 0, W, W);
    for (const [x, y, r, phase] of stars) {
      const a = 0.42 + 0.21 * sin(t * 0.73 + phase);
      spot(x, y, r * 0.75, "rgba(165,227,249," + a + ")");
      if (r > 1.2) {
        halo(x, y, 6, "#8de8ff48");
        line(x - 3, y, x + 3, y, "#c1eeff70", 0.6);
        line(x, y - 3, x, y + 3, "#c1eeff70", 0.6);
      }
    }
  }
  // Simplified coastlines for the animated illustration, in longitude / latitude pairs.
  const lands = [
    [
      -17, 15, -16, 22, -11, 27, -8, 32, -5, 36, 6, 37, 12, 37, 11, 33, 20, 31,
      23, 32, 33, 31, 34, 26, 43, 12, 51, 12, 48, 3, 42, -1, 40, -11, 36, -18,
      32, -26, 27, -33, 18, -35, 11, -19, 13, -13, 9, -5, 10, 3, 5, 5, -2, 5,
      -9, 4, -15, 10,
    ],
    [
      35, 31, 41, 37, 56, 30, 60, 26, 67, 25, 71, 21, 73, 19, 75, 11, 78, 8, 82,
      13, 86, 20, 91, 22, 94, 16, 98, 15, 101, 5, 104, 1, 103, 9, 108, 10, 109,
      16, 106, 20, 111, 21, 119, 24, 122, 30, 120, 34, 124, 40, 128, 35, 130,
      37, 128, 43, 137, 45, 141, 53, 138, 57, 147, 60, 156, 60, 157, 51, 163,
      57, 162, 62, 180, 66, 179, 71, 147, 72, 135, 71, 112, 76, 101, 78, 90, 73,
      81, 72, 67, 67, 61, 70, 48, 68, 40, 64, 36, 67, 28, 71, 20, 70, 10, 64, 5,
      60, 9, 57, 14, 56, 20, 62, 25, 65, 23, 60, 29, 60, 23, 56, 18, 54, 10, 54,
      8, 57, 6, 53, 1, 51, -5, 48, 0, 45, -3, 43, -9, 44, -9, 37, -5, 36, 2, 41,
      8, 44, 13, 43, 15, 39, 18, 40, 14, 45, 20, 40, 23, 36, 24, 41, 28, 42, 27,
      39, 36, 36,
    ],
    [
      35, 30, 39, 33, 48, 30, 51, 25, 55, 26, 59, 23, 58, 18, 52, 16, 45, 12,
      42, 14, 39, 21,
    ],
    [47, -13, 50, -12, 50, -17, 45, -26, 44, -20],
    [-8, 50, 0, 51, 2, 53, -2, 56, -3, 59, -6, 58, -5, 53],
    [-11, 52, -7, 55, -6, 52],
    [95, 6, 104, 0, 106, -6, 101, -4],
    [105, -6, 115, -8, 111, -9, 106, -8],
    [109, 1, 119, 7, 118, -4, 110, -3],
    [120, 17, 124, 19, 125, 7, 121, 9],
    [131, 32, 137, 35, 142, 44, 146, 43, 140, 36, 132, 31],
    [79, 9, 82, 8, 81, 5],
    [
      114, -21, 122, -16, 131, -12, 138, -17, 142, -10, 153, -27, 149, -38, 138,
      -35, 132, -32, 123, -34, 115, -33,
    ],
    [-53, 60, -43, 61, -23, 72, -20, 81, -54, 83, -74, 77],
    [-23, 64, -14, 65, -22, 67],
    [
      -82, 8, -72, 12, -59, 8, -49, 0, -35, -6, -39, -19, -51, -29, -58, -38,
      -66, -54, -73, -55, -75, -17, -81, -5,
    ],
    [
      -165, 65, -143, 70, -118, 69, -92, 73, -60, 66, -55, 48, -69, 44, -78, 35,
      -80, 25, -90, 30, -96, 20, -78, 9, -88, 12, -111, 25, -124, 42, -130, 54,
    ],
  ];
  function inside(lon, lat, poly) {
    let hit = false;
    for (let i = 0, j = poly.length - 2; i < poly.length; j = i, i += 2) {
      let x = poly[i],
        y = poly[i + 1],
        a = poly[j],
        b = poly[j + 1];
      if (y > lat !== b > lat && lon < x + ((lat - y) * (a - x)) / (b - y))
        hit = !hit;
    }
    return hit;
  }
  const R = 164,
    points = [];
  for (let lat = -77; lat < 81; lat += 1.52) {
    const c = cos(lat * rad),
      delta = 1.52 / c;
    for (let lon = -180 + random() * delta; lon < 180; lon += delta) {
      if (lands.some((poly) => inside(lon, lat, poly)))
        points.push([
          cos(lon * rad) * c,
          sin(lon * rad) * c,
          sin(lat * rad),
          random(),
        ]);
    }
  }
  // Hyderabad is the origin of the illustrative light trails.
  const cities = [
    [78.49, 17.39],
    [0.1, 51.5],
    [103.8, 1.3],
    [139.7, 35.7],
    [18.4, -33.9],
    [55.3, 25.2],
    [12, 42],
    [101, 15],
    [115.9, -31.9],
    [37, 55],
  ];
  function sphere(t) {
    const center = (62 + 19 * sin(0.15 * t)) * rad,
      ct = cos(center),
      st = sin(center),
      ca = cos(0.35),
      sa = sin(0.35);
    function view(x, y, z) {
      const a = x * ct + y * st;
      return [
        mid + R * (y * ct - x * st),
        mid - R * (z * ca - a * sa),
        a * ca + z * sa,
      ];
    }
    function project(lon, lat) {
      let u = lon * rad,
        v = lat * rad;
      return view(cos(u) * cos(v), sin(u) * cos(v), sin(v));
    }
    ctx.save();
    ctx.translate(mid, mid);
    ctx.rotate(-0.23);
    ctx.translate(-mid, -mid);
    halo(mid, mid, 223, "#3adffa94");
    ctx.beginPath();
    ctx.arc(mid, mid, R, 0, tau);
    ctx.shadowColor = "#5de1da";
    ctx.shadowBlur = 24;
    ctx.fillStyle = "#081b2a";
    ctx.fill();
    ctx.shadowBlur = 0;
    let shade = ctx.createRadialGradient(240, 246, 30, 230, 230, R);
    shade.addColorStop(0, "#061521");
    shade.addColorStop(0.64, "#0b2737");
    shade.addColorStop(0.91, "#103f51");
    shade.addColorStop(0.99, "#23849c");
    shade.addColorStop(1, "#92f7ff");
    spot(mid, mid, R, shade);
    ctx.save();
    ctx.beginPath();
    ctx.arc(mid, mid, R, 0, tau);
    ctx.clip();
    function grid(lon, lat, du, dv, n) {
      ctx.beginPath();
      let prev = false;
      for (let i = 0; i <= n; i++) {
        let [x, y, z] = project(lon + i * du, lat + i * dv);
        if (prev && z >= 0) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
        prev = z >= 0;
      }
      ctx.strokeStyle = "#69dffa31";
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
    for (let a = 0; a < 360; a += 15) grid(a, -90, 0, 3, 60);
    for (let a = -75; a <= 75; a += 15) grid(-180, a, 3, 0, 120);
    let land = ctx.createLinearGradient(100, 88, 316, 360);
    for (let [p, c] of [
      [0, "#caff97"],
      [0.32, "#69ffc2"],
      [0.64, "#3ee4ff"],
      [1, "#848cff"],
    ])
      land.addColorStop(p, c);
    ctx.fillStyle = land;
    for (const [u, v, w, light] of points) {
      let [x, y, z] = view(u, v, w);
      if (z < 0) continue;
      ctx.globalAlpha = 0.54 + 0.46 * light;
      ctx.beginPath();
      ctx.arc(x, y, (0.65 + 0.8 * sqrt(z)) * (0.86 + 0.22 * light), 0, tau);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    const target = cities.map((c) => project(...c)),
      [ax, ay] = target[0];
    for (let i = 1; i < target.length; i++) {
      const [x, y, z] = target[i];
      if (z < 0.04) continue;
      const height = Math.hypot(ax - x, ay - y) * 0.37,
        kx = (ax + x) / 2 + (y - ay) * 0.15,
        ky = (ay + y) / 2 - height;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(kx, ky, x, y);
      ctx.strokeStyle = i % 2 ? "#cdfc9cac" : "#83e8ffb0";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      let f = (t * 0.21 + i * 0.38) % 1,
        g = 1 - f,
        mx = ax * g * g + 2 * kx * g * f + x * f * f,
        my = ay * g * g + 2 * ky * g * f + y * f * f;
      halo(mx, my, 7, "#f3ffafba");
      spot(mx, my, 1.46, "#f8ffca");
    }
    target.forEach(([x, y, z], i) => {
      if (z < 0.04) return;
      let c = i ? "#a1f8ff" : "#c5ff79";
      halo(x, y, i ? 11 : 21, c + "ac");
      ctx.beginPath();
      ctx.arc(x, y, i ? 4.6 : 8, 0, tau);
      ctx.lineWidth = 1;
      ctx.strokeStyle = c;
      ctx.stroke();
      spot(x, y, i ? 2.3 : 4, i ? "#f7fffc" : c);
    });
    ctx.restore();
    ctx.save();
    ctx.translate(230, 230);
    ctx.rotate(0.16 * t);
    ctx.beginPath();
    ctx.arc(0, 0, 187, 0, tau);
    ctx.setLineDash([1, 5]);
    ctx.strokeStyle = "#9ae4fc6a";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    for (let a of [0, 2.2, 4.6]) {
      const x = 187 * cos(a),
        y = 187 * sin(a);
      halo(x, y, 12, "#9cebf8aa");
      spot(x, y, 2.6, "#cef8ff");
    }
    ctx.restore();
  }
  return function draw(t) {
    ctx.setTransform(canvas.width / W, 0, 0, canvas.width / W, 0, 0);
    sky(t);
    sphere(t);
  };
}
