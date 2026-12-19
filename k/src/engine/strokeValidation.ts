/**
 * Pure deterministic KanjiVG SVG Path Sampler & Stroke-by-Stroke Validator.
 * Works identically in browser Canvas AND headless Node.js unit tests (no DOM SVGPathElement dependency).
 * KanjiVG coordinate space is always 0..109 x 0..109.
 */

export interface StrokePoint {
  x: number;
  y: number;
}

export interface StrokeValidationResult {
  accepted: boolean;
  score: number; // 0..100
  reason: 'accepted' | 'too-short' | 'wrong-start' | 'wrong-direction' | 'wrong-end' | 'shape-drift';
  feedbackEn: string;
  feedbackKo: string;
}

function dist(a: StrokePoint, b: StrokePoint): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function cubicPoint(p0: StrokePoint, p1: StrokePoint, p2: StrokePoint, p3: StrokePoint, t: number): StrokePoint {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

function quadPoint(p0: StrokePoint, p1: StrokePoint, p2: StrokePoint, t: number): StrokePoint {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

/**
 * Parses a KanjiVG SVG path string (`d="..."`) into dense polyline points in 0..109 coordinates.
 * Handles M/m, L/l, H/h, V/v, C/c, S/s, Q/q, T/t, Z/z commands accurately.
 */
export function parseSvgPathToPoints(d: string, stepsPerCurve = 12): StrokePoint[] {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g);
  if (!tokens || tokens.length === 0) return [];

  const pts: StrokePoint[] = [];
  let i = 0;
  let cmd = '';
  let cx = 0;
  let cy = 0;
  let sx = 0;
  let sy = 0;
  let lastCtrlX = 0;
  let lastCtrlY = 0;
  let prevCmd = '';

  const readNum = (): number => {
    const val = parseFloat(tokens[i++] || '0');
    return Number.isFinite(val) ? val : 0;
  };
  const isCommand = (tok: string | undefined): boolean => Boolean(tok && /^[a-zA-Z]$/.test(tok));

  while (i < tokens.length) {
    if (isCommand(tokens[i])) {
      cmd = tokens[i++];
    } else if (!cmd) {
      break;
    }

    const rel = cmd === cmd.toLowerCase();
    const upper = cmd.toUpperCase();

    if (upper === 'M') {
      const x = readNum() + (rel ? cx : 0);
      const y = readNum() + (rel ? cy : 0);
      cx = x;
      cy = y;
      sx = x;
      sy = y;
      pts.push({ x, y });
      lastCtrlX = cx;
      lastCtrlY = cy;
      prevCmd = upper;
      // Subsequent coordinate pairs after M/m are treated as implicit L/l
      cmd = rel ? 'l' : 'L';
    } else if (upper === 'L') {
      const x = readNum() + (rel ? cx : 0);
      const y = readNum() + (rel ? cy : 0);
      const p0 = { x: cx, y: cy };
      const p1 = { x, y };
      for (let s = 1; s <= 4; s++) {
        const t = s / 4;
        pts.push({ x: p0.x + (p1.x - p0.x) * t, y: p0.y + (p1.y - p0.y) * t });
      }
      cx = x;
      cy = y;
      lastCtrlX = cx;
      lastCtrlY = cy;
      prevCmd = upper;
    } else if (upper === 'H') {
      const x = readNum() + (rel ? cx : 0);
      pts.push({ x, y: cy });
      cx = x;
      lastCtrlX = cx;
      lastCtrlY = cy;
      prevCmd = upper;
    } else if (upper === 'V') {
      const y = readNum() + (rel ? cy : 0);
      pts.push({ x: cx, y });
      cy = y;
      lastCtrlX = cx;
      lastCtrlY = cy;
      prevCmd = upper;
    } else if (upper === 'C') {
      const x1 = readNum() + (rel ? cx : 0);
      const y1 = readNum() + (rel ? cy : 0);
      const x2 = readNum() + (rel ? cx : 0);
      const y2 = readNum() + (rel ? cy : 0);
      const x = readNum() + (rel ? cx : 0);
      const y = readNum() + (rel ? cy : 0);
      const p0 = { x: cx, y: cy };
      const p1 = { x: x1, y: y1 };
      const p2 = { x: x2, y: y2 };
      const p3 = { x, y };
      for (let s = 1; s <= stepsPerCurve; s++) {
        pts.push(cubicPoint(p0, p1, p2, p3, s / stepsPerCurve));
      }
      cx = x;
      cy = y;
      lastCtrlX = x2;
      lastCtrlY = y2;
      prevCmd = upper;
    } else if (upper === 'S') {
      const x1 = prevCmd === 'C' || prevCmd === 'S' ? 2 * cx - lastCtrlX : cx;
      const y1 = prevCmd === 'C' || prevCmd === 'S' ? 2 * cy - lastCtrlY : cy;
      const x2 = readNum() + (rel ? cx : 0);
      const y2 = readNum() + (rel ? cy : 0);
      const x = readNum() + (rel ? cx : 0);
      const y = readNum() + (rel ? cy : 0);
      const p0 = { x: cx, y: cy };
      const p1 = { x: x1, y: y1 };
      const p2 = { x: x2, y: y2 };
      const p3 = { x, y };
      for (let s = 1; s <= stepsPerCurve; s++) {
        pts.push(cubicPoint(p0, p1, p2, p3, s / stepsPerCurve));
      }
      cx = x;
      cy = y;
      lastCtrlX = x2;
      lastCtrlY = y2;
      prevCmd = upper;
    } else if (upper === 'Q') {
      const x1 = readNum() + (rel ? cx : 0);
      const y1 = readNum() + (rel ? cy : 0);
      const x = readNum() + (rel ? cx : 0);
      const y = readNum() + (rel ? cy : 0);
      const p0 = { x: cx, y: cy };
      const p1 = { x: x1, y: y1 };
      const p2 = { x, y };
      for (let s = 1; s <= stepsPerCurve; s++) {
        pts.push(quadPoint(p0, p1, p2, s / stepsPerCurve));
      }
      cx = x;
      cy = y;
      lastCtrlX = x1;
      lastCtrlY = y1;
      prevCmd = upper;
    } else if (upper === 'T') {
      const x1 = prevCmd === 'Q' || prevCmd === 'T' ? 2 * cx - lastCtrlX : cx;
      const y1 = prevCmd === 'Q' || prevCmd === 'T' ? 2 * cy - lastCtrlY : cy;
      const x = readNum() + (rel ? cx : 0);
      const y = readNum() + (rel ? cy : 0);
      const p0 = { x: cx, y: cy };
      const p1 = { x: x1, y: y1 };
      const p2 = { x, y };
      for (let s = 1; s <= stepsPerCurve; s++) {
        pts.push(quadPoint(p0, p1, p2, s / stepsPerCurve));
      }
      cx = x;
      cy = y;
      lastCtrlX = x1;
      lastCtrlY = y1;
      prevCmd = upper;
    } else if (upper === 'Z') {
      pts.push({ x: sx, y: sy });
      cx = sx;
      cy = sy;
      prevCmd = upper;
    } else {
      // Skip unsupported command args safely
      i++;
    }
  }
  return pts;
}

export function polylineLength(pts: StrokePoint[]): number {
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += dist(pts[i - 1], pts[i]);
  }
  return len;
}

/**
 * Uniformly resamples a polyline into N evenly spaced points.
 */
export function resamplePolyline(pts: StrokePoint[], n = 16): StrokePoint[] {
  if (pts.length === 0) return [];
  if (pts.length === 1 || n <= 1) return Array.from({ length: n }, () => ({ ...pts[0] }));

  const total = polylineLength(pts);
  if (total < 1e-4) {
    return Array.from({ length: n }, () => ({ ...pts[0] }));
  }

  const out: StrokePoint[] = [{ ...pts[0] }];
  const step = total / (n - 1);
  let accum = 0;
  let prev = pts[0];

  for (let i = 1; i < pts.length && out.length < n; i++) {
    let curr = pts[i];
    let segLen = dist(prev, curr);
    while (accum + segLen >= step && out.length < n) {
      const remain = step - accum;
      const ratio = segLen > 1e-6 ? remain / segLen : 0;
      const interp = {
        x: prev.x + (curr.x - prev.x) * ratio,
        y: prev.y + (curr.y - prev.y) * ratio,
      };
      out.push(interp);
      prev = interp;
      segLen = dist(prev, curr);
      accum = 0;
    }
    accum += segLen;
    prev = curr;
  }

  while (out.length < n) {
    out.push({ ...pts[pts.length - 1] });
  }
  return out;
}

/**
 * Extracts start point and initial direction vector (for rendering directional guide arrow on canvas).
 */
export function getStrokeStartGuide(pathD: string): {
  start: StrokePoint;
  arrowTip: StrokePoint;
  angleDeg: number;
} | null {
  const raw = parseSvgPathToPoints(pathD, 10);
  if (raw.length < 2) return null;
  const resampled = resamplePolyline(raw, 12);
  const start = resampled[0];
  const next = resampled[Math.min(3, resampled.length - 1)];
  const dx = next.x - start.x;
  const dy = next.y - start.y;
  const mag = Math.hypot(dx, dy) || 1;
  const arrowLen = Math.min(18, Math.max(10, polylineLength(raw) * 0.35));
  return {
    start,
    arrowTip: {
      x: start.x + (dx / mag) * arrowLen,
      y: start.y + (dy / mag) * arrowLen,
    },
    angleDeg: (Math.atan2(dy, dx) * 180) / Math.PI,
  };
}

/**
 * Validates a user's drawn stroke (in canvas pixel coordinates) against the expected KanjiVG SVG path.
 * Uses forgiving human-drawing tolerances while strictly enforcing correct stroke order and direction.
 */
export function validateDrawnStroke(params: {
  userPoints: StrokePoint[];
  canvasSize: number;
  expectedPathD: string;
}): StrokeValidationResult {
  const { userPoints, canvasSize, expectedPathD } = params;
  const scale = 109 / Math.max(1, canvasSize);
  const normUser = userPoints.map((p) => ({ x: p.x * scale, y: p.y * scale }));

  const expectedRaw = parseSvgPathToPoints(expectedPathD, 12);
  if (expectedRaw.length < 2) {
    return {
      accepted: true,
      score: 100,
      reason: 'accepted',
      feedbackEn: 'Stroke accepted.',
      feedbackKo: '획이 정확합니다.',
    };
  }

  const userLen = polylineLength(normUser);
  const expLen = polylineLength(expectedRaw);

  // Short dot strokes (ten / 点) have small expected length (~6-16 in 109 space)
  const isDotStroke = expLen < 16;
  const minRequiredLen = isDotStroke ? 2.2 : Math.max(7, expLen * 0.35);

  if (normUser.length < 2 || userLen < minRequiredLen) {
    return {
      accepted: false,
      score: 15,
      reason: 'too-short',
      feedbackEn: 'Stroke was too short — follow the full path.',
      feedbackKo: '획이 너무 짧습니다. 끝까지 이어서 그려 보세요.',
    };
  }

  const uRes = resamplePolyline(normUser, 16);
  const eRes = resamplePolyline(expectedRaw, 16);

  const startDist = dist(uRes[0], eRes[0]);
  const endDist = dist(uRes[15], eRes[15]);
  const reverseStartDist = dist(uRes[0], eRes[15]);
  const reverseEndDist = dist(uRes[15], eRes[0]);

  // Pointwise average curve distance
  let sumDist = 0;
  for (let i = 0; i < 16; i++) {
    sumDist += dist(uRes[i], eRes[i]);
  }
  const meanCurveDist = sumDist / 16;

  // Overall direction cosine similarity
  const ux = uRes[15].x - uRes[0].x;
  const uy = uRes[15].y - uRes[0].y;
  const ex = eRes[15].x - eRes[0].x;
  const ey = eRes[15].y - eRes[0].y;
  const uMag = Math.hypot(ux, uy);
  const eMag = Math.hypot(ex, ey);
  const dirCos = uMag > 1e-3 && eMag > 1e-3 ? (ux * ex + uy * ey) / (uMag * eMag) : 1;

  // Detect backwards drawing explicitly for crisp coaching
  if (!isDotStroke && dirCos < -0.2 && reverseStartDist + reverseEndDist < startDist + endDist) {
    return {
      accepted: false,
      score: 25,
      reason: 'wrong-direction',
      feedbackEn: 'Reversed stroke direction — watch the arrow and draw from start to end.',
      feedbackKo: '획 방향이 반대입니다. 화살표 시작점에서 끝점 방향으로 그려 보세요.',
    };
  }

  // Tolerances calibrated in KanjiVG 109x109 space (forgiving for mouse & touch while catching wrong strokes)
  const startTolerance = isDotStroke ? 26 : 25;
  const endTolerance = isDotStroke ? 28 : 27;
  const meanTolerance = isDotStroke ? 23 : 22;

  if (startDist > startTolerance) {
    return {
      accepted: false,
      score: Math.max(10, Math.round(70 - startDist)),
      reason: 'wrong-start',
      feedbackEn: 'Start closer to the highlighted beginning point of this stroke.',
      feedbackKo: '표시된 획의 시작점에 더 가깝게 시작해 보세요.',
    };
  }

  if (!isDotStroke && dirCos < 0.25 && meanCurveDist > 16) {
    return {
      accepted: false,
      score: 35,
      reason: 'wrong-direction',
      feedbackEn: 'Stroke angle drifted — follow the directional guide.',
      feedbackKo: '획 각도가 벗어났습니다. 방향 안내를 따라 그려 보세요.',
    };
  }

  if (endDist > endTolerance) {
    return {
      accepted: false,
      score: Math.max(20, Math.round(80 - endDist)),
      reason: 'wrong-end',
      feedbackEn: 'Finish the stroke closer to the target endpoint.',
      feedbackKo: '획의 끝점을 목표 위치에 더 가깝게 마무리해 보세요.',
    };
  }

  if (meanCurveDist > meanTolerance) {
    return {
      accepted: false,
      score: Math.max(30, Math.round(90 - meanCurveDist * 2)),
      reason: 'shape-drift',
      feedbackEn: 'Good start and end, but follow the curve path more closely.',
      feedbackKo: '시작과 끝은 좋지만 획의 곡선 경로를 조금 더 따라 그려 보세요.',
    };
  }

  const score = Math.max(70, Math.min(100, Math.round(100 - meanCurveDist * 1.4)));
  return {
    accepted: true,
    score,
    reason: 'accepted',
    feedbackEn: 'Clean stroke!',
    feedbackKo: '정확한 획순입니다!',
  };
}
