import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// prerender.js roept deze functie aan voor iedere pagina.
export function render(path) {
  return renderToString(<App path={path} />)
}
