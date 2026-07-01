export type MetricKey = 'campuses' | 'coders' | 'activeSprints' | 'projects' | 'stories'

export type Chapter = {
  id: string
  kicker: string
  title: string
  line: string
  narration: string
  image: string
  video?: string
  poster?: string
  note: string
  metric?: MetricKey
}

const assetPath = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const chapters: Chapter[] = [
  {
    id: 'book-opens',
    kicker: 'Chapter I',
    title: 'The book opens on B612',
    line: 'Before the dashboard, there was a story.',
    narration:
      'Once upon a time, there was a small planet called B612. It looked quiet from far away, but inside it lived questions, dreams, teams, and coders who were learning to build their own future.',
    image: assetPath('story-images/01-portada-libro-b612.png'),
    note: 'Open slowly. Let the image breathe. This is the hook: do not mention features yet. Make the audience feel they are entering a book.',
  },
  {
    id: 'riwi-origin',
    kicker: 'Chapter II',
    title: 'A place where talent wakes up',
    line: 'Riwi appears as the planet where possibility becomes real.',
    narration:
      'In this universe, Riwi is the place where talent begins to wake up. A coder arrives with curiosity, with doubts, sometimes with fear, and discovers that code can become a path.',
    image: assetPath('story-images/02-riwi-origen.png'),
    note: 'This is where your Riwi videos can enter. Connect Riwi with opportunity, community, discipline, and transformation.',
    metric: 'campuses',
  },
  {
    id: 'rose',
    kicker: 'Chapter III',
    title: 'Every coder carries a rose',
    line: 'Potential is beautiful, but it needs care.',
    narration:
      'The rose is the talent inside every coder. Some roses bloom quickly. Others need more time, more feedback, and someone who can notice what is growing before it becomes obvious.',
    image: assetPath('story-images/03-rosa-talento.png'),
    note: 'Make this emotional. The rose is not a decoration; it is the potential of each coder.',
    metric: 'coders',
  },
  {
    id: 'fox',
    kicker: 'Chapter IV',
    title: 'The fox teaches us to guide',
    line: 'No one grows alone.',
    narration:
      'Then the fox appears. The fox does not walk the journey for the coder. The fox helps them see, trust, practice, receive feedback, and understand that growth is built with others.',
    image: assetPath('story-images/04-zorro-guia.png'),
    note: 'Connect the fox with TLs, leaders, mentors, clans, and cells. Keep the tone human, not technical.',
  },
  {
    id: 'sprints',
    kicker: 'Chapter V',
    title: 'Every sprint becomes a chapter',
    line: 'Ideas become stories, and stories become progress.',
    narration:
      'Days become sprints. Ideas become user stories. Small decisions become evidence. The coder does not just learn concepts; they leave a trace of effort, teamwork, mistakes, and delivery.',
    image: assetPath('story-images/05-sprints-viaje.png'),
    note: 'Pick up the rhythm here. This is the movement scene: Scrum, stories, boards, ceremonies, and real practice.',
    metric: 'stories',
  },
  {
    id: 'mission',
    kicker: 'Chapter VI',
    title: 'The universe asks for a map',
    line: 'When many journeys move at once, guidance needs clarity.',
    narration:
      'As the planet grows, one journey becomes many journeys. More coders, more cells, more projects, more sprints. The story is alive, but to care for it, we need a map that can see it clearly.',
    image: assetPath('story-images/06-mapa-vivo.png'),
    note: 'This is the bridge. End the story with a question: how do we protect and guide every path when the universe becomes bigger?',
    metric: 'projects',
  },
  {
    id: 'problem',
    kicker: 'The Problem',
    title: 'The signals were scattered',
    line: 'Talent was growing, but visibility was fragmented.',
    narration:
      'The problem was not a lack of talent. The problem was that stories, feedback, evaluations, roles, ceremonies, and progress were living in different places. Without one clear view, it was harder to know who needed help, who was ready to lead, and what decision should come next.',
    image: assetPath('story-images/07-problem.png'),
    note: 'Now become direct. This is the first analytical slide after the fairy tale. Name the pain: scattered data, low visibility, harder follow-up.',
    metric: 'stories',
  },
  {
    id: 'solution',
    kicker: 'The Solution',
    title: 'B612 turns data into guidance',
    line: 'A living map for coders, TLs, admins, and talent growth.',
    narration:
      'So we built B612: one connected universe where boards, sprints, projects, ceremonies, roses, and Talent Passport work with real data. The goal is not to replace the human story, but to help Riwi see it, guide it, and make it grow.',
    image: assetPath('story-images/08-solution.png'),
    note: 'This is where you hand off to the product explanation. B612 is the compass: real data, clear journeys, better decisions.',
    metric: 'projects',
  },
  {
    id: 'demo',
    kicker: 'Final Scene',
    title: 'Now the story becomes real',
    line: 'Let us move from the tale into the demo.',
    narration:
      'The Little Prince has seen the planet, the rose, the fox, the journey, the problem, and the map. Now it is time to see this universe in motion: Riwi, B612, and the real experience we are about to present.',
    image: assetPath('story-images/02-riwi-origen.png'),
    video: assetPath('videos/presentacion.mp4'),
    poster: assetPath('story-images/02-riwi-origen.png'),
    note: 'Use this as the final bridge. After a few seconds of video, hand off into the live demo or the next presenter.',
    metric: 'projects',
  },
]
