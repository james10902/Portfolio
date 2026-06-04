import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import TechStack from '@/components/sections/TechStack'
import Projects from '@/components/sections/Projects'
import GitHubRepos from '@/components/sections/GitHubRepos'
import Experience from '@/components/sections/Experience'
import ResumeDownload from '@/components/sections/ResumeDownload'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <GitHubRepos />
      <Experience />
      <ResumeDownload />
      <Contact />
      <Footer />
    </main>
  )
}
