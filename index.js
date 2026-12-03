/**
 * Host half of the anime glass skin: serves the wallpaper bytes at a fixed
 * same-origin path so the Client module can use it as a CSS background.
 *
 * The file is read on every request, so replacing `assets/wallpaper.*` and
 * refreshing the page swaps the picture without reinstalling the bundle.
 */
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const assetsDir = path.join(here, 'assets')

/** Same-origin path the Client module paints as the page wallpaper. */
export const WALLPAPER_ROUTE = '/anime-glass-skin/wallpaper'

const MIME = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
}

/** Preference order when several candidates sit in `assets`. */
const EXTENSIONS = ['.webp', '.jpg', '.jpeg', '.png', '.avif', '.gif', '.svg']

async function resolveWallpaper() {
  for (const extension of EXTENSIONS) {
    const file = path.join(assetsDir, `wallpaper${extension}`)
    try {
      const info = await stat(file)
      if (info.isFile() && info.size > 0) return { file, type: MIME[extension] }
    } catch {
      // Try the next candidate.
    }
  }
  return undefined
}

export const inject = ['webServer']

export function apply(ctx) {
  ctx.effect(() =>
    ctx.webServer.register({
      kind: 'exact',
      path: WALLPAPER_ROUTE,
      resource: async () => {
        const wallpaper = await resolveWallpaper()
        if (wallpaper === undefined) {
          return new Response('anime-glass-skin: no wallpaper in assets/', {
            status: 404,
            headers: { 'content-type': 'text/plain; charset=utf-8' },
          })
        }
        return new Response(await readFile(wallpaper.file), {
          headers: {
            'content-type': wallpaper.type,
            'cache-control': 'no-store',
          },
        })
      },
    }),
  )
}