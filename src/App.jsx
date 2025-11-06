import { useApi } from './hooks/useApi'
import TopSection from './components/TopSection/TopSection'
import Header from './components/Header/Header'
import SectionOne from './components/SectionOne/SectionOne'
import SectionTwo from './components/SectionTwo/SectionTwo'
import SectionThree from './components/SectionThree/SectionThree'
import SectionFour from './components/SectionFour/SectionFour'
import SectionFive from './components/SectionFive/SectionFive'
import SectionSix from './components/SectionSix/SectionSix'
import SectionSeven from './components/SectionSeven/SectionSeven'
import SectionEight from './components/SectionEight/SectionEight'
import Footer from './components/Footer/Footer'

function App() {
  const { data: blogs } = useApi('http://localhost:5000/blogs')
  const { data: plans } = useApi('http://localhost:5000/plans')
  const { data: comments } = useApi('http://localhost:5000/comments')

  return (
    <>
      <TopSection />
      <Header />
      <main>
        <SectionOne />
        <SectionTwo />
        <SectionThree />
        <SectionFour />
        <SectionFive comments={comments} />
        <SectionSix plans={plans} />
        <SectionSeven blogs={blogs} />
        <SectionEight />
      </main>
      <Footer />
    </>
  )
}

export default App


