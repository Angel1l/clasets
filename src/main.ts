import './style.css'
import viteLogo from '/vite.svg'
import './aprendiendo/1'
import './aprendiendo/2'
import './aprendiendo/3'
import './aprendiendo/4'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
  </div>
`

