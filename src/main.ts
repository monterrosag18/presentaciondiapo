import './styles.css'
import { chapters, type MetricKey } from './story'

type Summary = {
  campuses: number
  coders: number
  activeSprints: number
  projects: number
  stories: number
}

const API_URL = import.meta.env.VITE_B612_API_URL ?? '/api'
const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('App root not found')

let index = 0
let notesVisible = false
let summary: Summary | null = null
let apiLabel = 'Connecting to B612'

app.innerHTML = `
  <main class="deck" data-deck>
    <div class="scene-bg" data-bg-a></div>
    <div class="scene-bg scene-bg--next" data-bg-b></div>
    <div class="ambient ambient--one"></div>
    <div class="ambient ambient--two"></div>
    <div class="particles"></div>
    <div class="shade"></div>
    <div class="book-frame" aria-hidden="true">
      <div class="book-edge book-edge--left"></div>
      <div class="book-edge book-edge--right"></div>
      <div class="book-spine"></div>
      <div class="book-page-turn" data-page-turn></div>
    </div>
    <header class="topbar">
      <div class="brand">
        <span>B612</span>
        <strong>Riwi · story intro</strong>
      </div>
      <div class="live-pill" data-live>${apiLabel}</div>
    </header>
    <section class="copy">
      <p class="kicker" data-kicker></p>
      <h1 data-title></h1>
      <p class="line" data-line></p>
      <p class="narration" data-narration></p>
      <div class="chapter-meta">
        <span data-counter></span>
        <span data-metric></span>
      </div>
    </section>
    <section class="video-stage" data-video-stage aria-label="Presentation video">
      <div class="video-frame">
        <video data-video controls playsinline preload="metadata"></video>
      </div>
    </section>
    <aside class="notes" data-notes>
      <strong>Speaker note</strong>
      <p data-note></p>
    </aside>
    <nav class="chapter-nav" aria-label="Story chapters">
      <button data-prev aria-label="Previous chapter">&larr;</button>
      <div class="dots" data-dots></div>
      <button data-next aria-label="Next chapter">&rarr;</button>
    </nav>
  </main>
`

const el = {
  deck: document.querySelector<HTMLElement>('[data-deck]')!,
  bgA: document.querySelector<HTMLElement>('[data-bg-a]')!,
  bgB: document.querySelector<HTMLElement>('[data-bg-b]')!,
  pageTurn: document.querySelector<HTMLElement>('[data-page-turn]')!,
  kicker: document.querySelector<HTMLElement>('[data-kicker]')!,
  title: document.querySelector<HTMLElement>('[data-title]')!,
  line: document.querySelector<HTMLElement>('[data-line]')!,
  narration: document.querySelector<HTMLElement>('[data-narration]')!,
  counter: document.querySelector<HTMLElement>('[data-counter]')!,
  metric: document.querySelector<HTMLElement>('[data-metric]')!,
  note: document.querySelector<HTMLElement>('[data-note]')!,
  notes: document.querySelector<HTMLElement>('[data-notes]')!,
  live: document.querySelector<HTMLElement>('[data-live]')!,
  dots: document.querySelector<HTMLElement>('[data-dots]')!,
  videoStage: document.querySelector<HTMLElement>('[data-video-stage]')!,
  video: document.querySelector<HTMLVideoElement>('[data-video]')!,
}

function metricText(metric?: MetricKey) {
  if (!summary || !metric) return 'visual story'
  const labels: Record<MetricKey, string> = {
    campuses: 'real campuses',
    coders: 'registered coders',
    activeSprints: 'active sprints',
    projects: 'projects',
    stories: 'user stories',
  }
  return `${summary[metric]} ${labels[metric]}`
}

function renderDots() {
  el.dots.innerHTML = chapters
    .map((chapter, chapterIndex) => `<button class="${chapterIndex === index ? 'active' : ''}" data-jump="${chapterIndex}" aria-label="${chapter.title}"></button>`)
    .join('')
  el.dots.querySelectorAll<HTMLButtonElement>('button').forEach(button => {
    button.addEventListener('click', () => {
      const nextIndex = Number(button.dataset.jump)
      const direction = nextIndex >= index ? 1 : -1
      index = nextIndex
      render(true, direction)
    })
  })
}

function render(animate = false, direction = 1) {
  const chapter = chapters[index]
  const bg = `url("${chapter.image}")`
  el.deck.dataset.chapter = chapter.id
  el.deck.dataset.turn = direction < 0 ? 'backward' : 'forward'

  if (animate) {
    el.pageTurn.style.backgroundImage = el.bgA.style.backgroundImage || bg
    el.bgB.style.backgroundImage = bg
    el.deck.classList.add('is-turning')
    window.setTimeout(() => {
      el.bgA.style.backgroundImage = bg
      el.deck.classList.remove('is-turning')
    }, 1700)
  } else {
    el.bgA.style.backgroundImage = bg
    el.bgB.style.backgroundImage = bg
  }

  el.kicker.textContent = chapter.kicker
  el.title.textContent = chapter.title
  el.line.textContent = chapter.line
  el.narration.textContent = chapter.narration
  if (chapter.video) {
    if (el.video.getAttribute('src') !== chapter.video) {
      el.video.src = chapter.video
      if (chapter.poster) el.video.poster = chapter.poster
      el.video.load()
    }
    el.videoStage.dataset.visible = 'true'
  } else {
    el.video.pause()
    el.videoStage.dataset.visible = 'false'
  }
  el.counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(chapters.length).padStart(2, '0')}`
  el.metric.textContent = metricText(chapter.metric)
  el.note.textContent = chapter.note
  el.notes.dataset.visible = String(notesVisible)
  el.live.textContent = apiLabel
  renderDots()
}

function go(delta: number) {
  const nextIndex = Math.max(0, Math.min(chapters.length - 1, index + delta))
  if (nextIndex === index) return
  index = nextIndex
  render(true, delta)
}

document.querySelector('[data-prev]')?.addEventListener('click', () => go(-1))
document.querySelector('[data-next]')?.addEventListener('click', () => go(1))

window.addEventListener('pointermove', event => {
  const x = (event.clientX / window.innerWidth - 0.5).toFixed(3)
  const y = (event.clientY / window.innerHeight - 0.5).toFixed(3)
  el.deck.style.setProperty('--mx', x)
  el.deck.style.setProperty('--my', y)
})

window.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === ' ') go(1)
  if (event.key === 'ArrowLeft') go(-1)
  if (event.key.toLowerCase() === 'n') {
    notesVisible = !notesVisible
    render()
  }
  if (event.key.toLowerCase() === 'f') {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined)
    else document.documentElement.requestFullscreen().catch(() => undefined)
  }
})

async function loadSummary() {
  try {
    const response = await fetch(`${API_URL}/dashboard/summary`)
    if (!response.ok) throw new Error(String(response.status))
    summary = await response.json() as Summary
    apiLabel = 'Live B612 data connected'
  } catch {
    apiLabel = 'Story mode'
  } finally {
    render()
  }
}

render()
void loadSummary()
