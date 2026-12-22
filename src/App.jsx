import { sections } from './content.js'
import Hero from './components/Hero.jsx'
import MainContent from './components/MainContent.jsx'

export default function App() {
  return (
    <div className="fade">
      <Hero />
      <main>
        {sections.map((data) => <MainContent key={data.id} data={data} />)}
      </main>
    </div>
  )
}
