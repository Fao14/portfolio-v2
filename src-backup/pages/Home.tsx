import About from '../sections/home/About'
import Approach from '../sections/home/Approach'
import Contact from '../sections/home/Contact'
import Explorations from '../sections/home/Explorations'
import Hero from '../sections/home/Hero'
import SelectedWork from '../sections/home/SelectedWork'
import Toolkit from '../sections/home/Toolkit'
import { usePageMeta } from '../lib/hooks'

export default function Home() {
  usePageMeta(
    'Faith Ouma | UI/UX Designer',
    'Faith Ouma is a UI/UX designer and creative developer in Nairobi, Kenya. Case studies on the problem, the people and the design behind each project.',
  )

  return (
    <>
      <Hero />
      <SelectedWork />
      <Approach />
      <About />
      <Explorations />
      <Toolkit />
      <Contact />
    </>
  )
}
