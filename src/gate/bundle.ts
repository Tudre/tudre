/// <reference lib="dom" />
import * as esbuild from 'esbuild'
import { resolve } from 'node:path'

let cached: string | undefined

export async function buildGateScript(): Promise<string> {
  if (cached) return cached
  // Astro bundles this module into dist/, so import.meta.url is not the source file.
  const entry = resolve(process.cwd(), 'src/gate/boot.ts')
  const result = await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    format: 'iife',
    platform: 'browser',
    target: 'es2022',
    minify: true,
  })
  const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
  cached = js
  return cached
}
