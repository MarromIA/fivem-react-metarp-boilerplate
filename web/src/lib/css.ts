// src/lib/css.ts

/**
 * Convierte px a vh (viewport height)
 */
export const vh = (i: number): `${string}vh` => `${0.09259259259259259 * i}vh`;

/**
 * Convierte px a vmin (viewport minimum)
 */
export const vmin = (i: number): `${string}vmin` => `${0.09259259259259259 * i}vmin`;

/**
 * Convierte px a vw (viewport width)
 */
export const vw = (i: number): `${string}vw` => `${0.05208 * i}vw`;
