// Ik render elke pagina bij de build naar echte HTML.
// Zo werkt de site ook als JavaScript niet laadt (progressive enhancement).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { render } from './dist-ssr/entry-server.js'

const pages = [
  { path: '/', file: 'dist/index.html', title: 'Jasin Ahmed | Front-end developer' },
  { path: '/contact', file: 'dist/contact/index.html', title: 'Contact | Jasin Ahmed' },]

const template = await readFile('dist/index.html', 'utf8')

for (const page of pages) {
  const html = template
    .replace('<!--app-->', render(page.path))
    .replace(/<title>.*<\/title>/, `<title>${page.title}</title>`)

  await mkdir(dirname(page.file), { recursive: true })
  await writeFile(page.file, html)
}

await rm('dist-ssr', { recursive: true })
