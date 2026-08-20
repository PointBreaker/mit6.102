import type { Point, Turtle } from './turtle.js';

const todo = (name: string): never => { throw new Error(`TODO: implement ${name}`); };

export function drawSquare(turtle: Turtle, sideLength: number): void { void turtle; void sideLength; todo('drawSquare'); }
export function chordLength(radius: number, angle: number): number { void radius; void angle; return todo('chordLength'); }
export function drawApproximateCircle(turtle: Turtle, radius: number, numSides: number): void { void turtle; void radius; void numSides; todo('drawApproximateCircle'); }
export function distance(p1: Point, p2: Point): number { void p1; void p2; return todo('distance'); }
export function findPath(points: Point[]): number[] { void points; return todo('findPath'); }
export function drawPersonalArt(turtle: Turtle): void { void turtle; todo('drawPersonalArt'); }
