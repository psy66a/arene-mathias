// Types du mode « zones » : 4 combattants, 4 bases, un pouvoir au centre.
// Comme le moteur du serpent, ce moteur ne touche jamais le DOM : il tourne sur le serveur.

import type { Direction, Point, Status } from '../engine/types.ts'

/** Un combattant : un carré qui se déplace d'une case par tick. */
export type Fighter = {
  readonly id: string
  readonly name: string
  readonly color: string
  readonly bot: boolean
  readonly position: Point
  readonly direction: Direction // le dernier déplacement, répété si aucune touche
  readonly hp: number
  readonly attack: number
  readonly respawnIn: number // ticks avant de réapparaître ; 0 = sur la carte
}

/** Une base : un carré de 4 × 4 cases, qui rétrécit quand ses PV baissent. */
export type Zone = {
  readonly owner: string // l'id du combattant à qui elle appartient
  readonly origin: Point // la case en haut à gauche du carré 4 × 4
  readonly hp: number
}

/** Le résultat d'un combattant à la fin de la partie. */
export type Outcome = 'win' | 'draw' | 'lose'

/** L'état complet d'une partie. Immuable : chaque tick renvoie un nouvel état. */
export type ZoneState = {
  readonly width: number
  readonly height: number
  readonly fighters: readonly Fighter[]
  readonly zones: readonly Zone[]
  readonly power: Point | null // la position du pouvoir, ou null s'il a été ramassé
  readonly powerRespawnIn: number // ticks avant sa réapparition
  readonly tick: number
  readonly ticksLeft: number // ticks avant la fin du temps
  readonly status: Status
  readonly outcomes: Readonly<Record<string, Outcome>> | null // null tant que la partie n'est pas finie
}

/** Durée d'un tick : tout le monde se déplace d'une case par seconde. */
export const TICK_MS = 1000

/** PV d'un combattant à l'apparition. */
export const FIGHTER_HP = 10

/** Attaque d'un combattant sans pouvoir. */
export const BASE_ATTACK = 1

/** Ticks d'attente avant de réapparaître dans sa base. */
export const RESPAWN_TICKS = 3

/** PV d'une zone au début de la partie. */
export const ZONE_HP = 30

/** Jusqu'à ce seuil (inclus), la zone occupe encore ses 16 cases. */
export const ZONE_FULL_HP = 23

/** À partir de ce seuil (inclus), la zone n'occupe plus que les 4 cases du centre. */
export const ZONE_CORE_HP = 15