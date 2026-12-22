// // import { useEffect, useState } from 'react'
// // import { pages } from './content.js'
// // import Hero from './components/Hero.jsx'
// // import MainContent from './components/MainContent.jsx'
// // import FeatureCards from './components/FeatureCards.jsx'
// // import Footer from './components/Footer.jsx'

// // const read = () => (Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : 'home')

// // export default function App() {
// //   const [page, setPage] = useState(read)
// //   useEffect(() => {
// //     const change = () => { setPage(read()); window.scrollTo({ top: 0, behavior: 'instant' }) }
// //     addEventListener('hashchange', change)
// //     return () => removeEventListener('hashchange', change)
// //   }, [])
// //   const data = pages[page]
// //   return (
// //     <div key={page} className={`fade ${page === 'home' ? '' : 'mx-auto max-w-7xl'}`}>
// //       <Hero page={page} data={data} />
// //       <main className={page === 'home' ? 'mx-auto max-w-7xl' : ''}><MainContent data={data} /><FeatureCards page={page} data={data} /></main>
// //       <div className={page === 'home' ? 'mx-auto max-w-7xl' : ''}><Footer /></div>
// //     </div>
// //   )
// // }

// import { useEffect, useState } from 'react'
// import { pages } from './content.js'
// import Hero from './components/Hero.jsx'
// import MainContent from './components/MainContent.jsx'
// import FeatureCards from './components/FeatureCards.jsx'
// import Footer from './components/Footer.jsx'

// const read = () => (Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : 'home')

// export default function App() {
//   const [page, setPage] = useState(read)
//   useEffect(() => {
//     const change = () => { setPage(read()); window.scrollTo({ top: 0, behavior: 'instant' }) }
//     addEventListener('hashchange', change)
//     return () => removeEventListener('hashchange', change)
//   }, [])
//   const data = pages[page]
//   return (
//     <div key={page} className={`fade ${page === 'home' ? '' : 'mx-auto max-w-7xl'}`}>
//       <Hero page={page} data={data} />
//       <main><MainContent data={data} /><FeatureCards page={page} data={data} /></main>
//       <Footer />
//     </div>
//   )
// }

import { sections } from './content.js'
import Hero from './components/Hero.jsx'
import MainContent from './components/MainContent.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="fade">
      <Hero />
      <main>
        {sections.map((data) => <MainContent key={data.id} data={data} />)}
      </main>
      <Footer />
    </div>
  )
}
