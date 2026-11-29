import type { ComponentProps, ComponentType } from 'react'
import type { CharacterName } from '../../content'
import MochiDrawing from './Mochi'
import MapleDrawing from './Maple'
import RenDrawing from './Ren'
import KuroDrawing from './Kuro'

// Image files placed in src/assets/characters/ are picked up when the site is built.
const files = import.meta.glob('../../assets/characters/*.{png,webp,svg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

function withOwnArtwork<P extends object>(who: CharacterName, Drawing: ComponentType<P>) {
  const url = Object.entries(files).find(([path]) => path.split('/').pop()?.split('.')[0].toLowerCase() === who)?.[1]
  return function Art(props: P) {
    return url ? <img src={url} alt="" className="size-full object-contain object-bottom" draggable={false} /> : <Drawing {...props} />
  }
}

export const Mochi = withOwnArtwork('mochi', MochiDrawing)
export const Maple = withOwnArtwork('maple', MapleDrawing)
export const Ren = withOwnArtwork<ComponentProps<typeof RenDrawing>>('ren', RenDrawing)
export const Kuro = withOwnArtwork<ComponentProps<typeof KuroDrawing>>('kuro', KuroDrawing)
