import p1 from '../assets/project-1.svg'
import p2 from '../assets/project-2.svg'
import p3 from '../assets/project-3.svg'

/*
  Note: Run `npm run images:build` after adding your full-size images (jpg/png) into `src/assets/`
  to generate responsive JPGs and WebP variants (project-1-400.jpg, project-1-800.jpg, project-1-800.webp, etc.).
*/

const projects = [
  {
    id: 'project-1',
    title: 'Short Film — "Paper Skies"',
    tags: ['2D Animation', 'Character Design', 'Editing'],
    description: 'A 3-minute hand-drawn short exploring memory and motion. Lead animator and editor.',
    img: p1,
    alt: 'Still from short film Paper Skies',
    // Optional responsive sources produced by `npm run images:build`:
    // imgWebp: '/src/assets/project-1-800.webp',
    // srcSet: '/src/assets/project-1-400.jpg 400w, /src/assets/project-1-800.jpg 800w'
  },
  {
    id: 'project-2',
    title: '3D Render — "Studio Scene"',
    tags: ['3D Rendering', 'Lighting', 'Texturing'],
    description: 'A stylized 3D interior scene focused on lighting, composition and atmosphere.',
    img: p2,
    alt: '3D render of a stylized studio scene'
  },
  {
    id: 'project-3',
    title: 'Motion Piece — "Transit"',
    tags: ['Motion Graphics', 'Video Editing'],
    description: 'Kinetic typography and motion graphics sequence for a music track.',
    img: p3,
    alt: 'Motion piece still - Transit'
  }
]

export default projects
