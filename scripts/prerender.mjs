/**
 * Escribe el HTML de la portada dentro de dist/index.html para que se vea al instante
 * y los buscadores lean todo el contenido. app.html queda vacío para las demás rutas.
 */
import { copyFile, readFile, rm, writeFile } from 'node:fs/promises'
import { text } from 'node:stream/consumers'
import { prerenderToNodeStream } from 'react-dom/static'
import { page } from '../dist-ssr/entry-server.js'

const shell = '<div id="root"></div>'
const html = await readFile('dist/index.html', 'utf8')
if (!html.includes(shell)) throw new Error('No se encontró el contenedor #root en index.html')

const { prelude } = await prerenderToNodeStream(page('/'), {
  // Todo en su lugar, sin depender de JavaScript para mostrarse.
  progressiveChunkSize: Infinity,
})
const content = await text(prelude)

await copyFile('dist/index.html', 'dist/app.html')
await writeFile(
  'dist/index.html',
  html.replace(shell, () => `<div id="root" data-prerendered="/">${content}</div>`),
)
await rm('dist-ssr', { recursive: true, force: true })
