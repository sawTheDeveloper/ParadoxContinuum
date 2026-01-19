import './style.css'
import javascriptLogo from './javascript.svg'
import ParadoxLogo from '/ParadoxLogo.png'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${ParadoxLogo}" class="logo" alt="Vite logo" />
    </a>


`

setupCounter(document.querySelector('#counter'))
