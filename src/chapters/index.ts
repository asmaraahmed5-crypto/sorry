import { lazy, type ComponentType } from 'react'
import type { ChapterProps } from './types'

export type Theme = 'hello' | 'bronze' | 'ocean' | 'rust' | 'wine' | 'indigo' | 'emerald' | 'ink'

interface Page {
  label: string
  /** The background colours behind a daytime page. */
  theme: Theme
  mood?: 'day' | 'dusk' | 'night'
  Component: ComponentType<ChapterProps>
}

const loaders: Array<[string, Theme, () => Promise<{ default: ComponentType<ChapterProps> }>, Page['mood']?]> = [
  ['Chapter one', 'bronze', () => import('./HowItStarted')],
  ['Chapter two', 'ocean', () => import('./MoreThanPlans')],
  ['Chapter three', 'rust', () => import('./StubbornParts')],
  ['Chapter four', 'wine', () => import('./Apology')],
  ['Chapter five', 'indigo', () => import('./Memories')],
  ['Chapter six', 'indigo', () => import('./PowerUp'), 'dusk'],
  ['Chapter seven', 'emerald', () => import('./WhatMatters')],
  ['A letter', 'ink', () => import('./MainLetter')],
  ['To be continued', 'ink', () => import('./Finale'), 'night'],
]

export const pages: Page[] = loaders.map(([label, theme, load, mood]) => ({ label, theme, mood, Component: lazy(load) }))

export function preloadPages() {
  // A failed preload is harmless: the page is requested again when it is opened.
  loaders.forEach(([, , load]) => void load().catch(() => {}))
}
