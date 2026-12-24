import type { Point } from '../../lib/math';
import { wavyOutline } from '../../lib/outline';

/** Part of the hero that the sauce covers, in canvas pixels. */
export interface SauceArea {
  width: number;
  height: number;
  /** Centre of the pizza. */
  center: Point;
  pizzaRadius: number;
  /** Radius that covers the whole hero from the centre of the pizza. */
  fullRadius: number;
}

export interface SauceWave {
  /** 0-1: how much of the background the sauce covers. */
  cover: number;
  /** 0-1: how much the hole that shows the new background has opened. */
  opening: number;
  phase: number;
}

/** The sauce starts inside the pizza, so its first edge is never seen. */
const START_RADIUS = 0.8;
const RIPPLE_COUNT = 8;

const SAUCE_GRADIENT: readonly [offset: number, color: string][] = [
  [0, '#8f0718'],
  [0.75, '#cf1a26'],
  [1, '#ea3b2a'],
];

export function tracePath(context: CanvasRenderingContext2D, points: readonly Point[]): void {
  context.beginPath();
  for (const { x, y } of points) context.lineTo(x, y);
  context.closePath();
}

function strokePath(context: CanvasRenderingContext2D, width: number, color: string): void {
  context.lineWidth = width;
  context.strokeStyle = color;
  context.stroke();
}

function getEdgeRadius({ pizzaRadius, fullRadius }: SauceArea, progress: number): number {
  const start = pizzaRadius * START_RADIUS;
  return start + (fullRadius - start) * progress;
}

function drawSauce(
  context: CanvasRenderingContext2D,
  { center, pizzaRadius }: SauceArea,
  radius: number,
  phase: number,
): void {
  const gradient = context.createRadialGradient(
    center.x,
    center.y,
    pizzaRadius * 0.7,
    center.x,
    center.y,
    Math.max(radius, pizzaRadius),
  );
  for (const [offset, color] of SAUCE_GRADIENT) gradient.addColorStop(offset, color);

  tracePath(context, wavyOutline({ center, radius, phase: phase * 5 }));
  context.fillStyle = gradient;
  context.fill();
  strokePath(context, 16, '#ff6a4640');
  strokePath(context, 2.5, '#ffc9a8b0');
}

/** Thin lines inside the sauce, wavier towards the edge, that make it look thick. */
function drawRipples(
  context: CanvasRenderingContext2D,
  { center, pizzaRadius }: SauceArea,
  sauceRadius: number,
  phase: number,
): void {
  const start = pizzaRadius * 0.9;
  for (let i = 1; i <= RIPPLE_COUNT; i++) {
    const position = i / (RIPPLE_COUNT + 1);
    const radius = start + (sauceRadius - start) * position ** 0.9;
    if (radius < pizzaRadius) continue;
    const waviness = 0.25 + 0.7 * position;
    tracePath(context, wavyOutline({ center, radius, phase: phase * 5 + i * 0.35, waviness }));
    strokePath(context, i % 3 === 0 ? 3 : 1.4, i % 2 === 0 ? '#5e000c50' : '#ffb49a55');
  }
}

function drawOpening(
  context: CanvasRenderingContext2D,
  center: Point,
  radius: number,
  phase: number,
): void {
  tracePath(context, wavyOutline({ center, radius, phase: phase * 4 + 2 }));
  strokePath(context, 46, '#5e000c55');
  strokePath(context, 20, '#ff5a3c66');
  context.globalCompositeOperation = 'destination-out';
  context.fillStyle = '#000';
  context.fill();
  context.globalCompositeOperation = 'source-over';
  strokePath(context, 2.5, '#ffd9c0cc');
}

/** Wave of sauce that hides the old background and then opens to show the new one. */
export function drawSauceWave(
  context: CanvasRenderingContext2D,
  area: SauceArea,
  { cover, opening, phase }: SauceWave,
): void {
  context.clearRect(0, 0, area.width, area.height);
  if (cover <= 0 || opening >= 1) return;
  const radius = getEdgeRadius(area, cover);
  drawSauce(context, area, radius, phase);
  drawRipples(context, area, radius, phase);
  if (opening > 0) drawOpening(context, area.center, getEdgeRadius(area, opening), phase);
}
