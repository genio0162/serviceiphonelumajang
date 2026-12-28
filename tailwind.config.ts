import type { Config } from 'tailwindcss'

// Hanya reset dasar Tailwind yang dipakai; gaya situs ada di app/globals.css.
const config: Config = {
  content: ['./components/**/*.tsx', './app/**/*.tsx'],
}
export default config
