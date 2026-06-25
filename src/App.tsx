import { AuroraBackground } from './components/AuroraBackground'
import { HeroSection } from './components/HeroSection'

export default function App() {
  return (
    <AuroraBackground>
      <main>
        <HeroSection />
        <section
          id="dang-ky"
          className="mx-auto max-w-6xl px-4 py-16 text-center text-slate-400 sm:px-6"
        >
          <p className="text-sm">
            Các section scrollytelling tiếp theo sẽ được triển khai sau khi bạn phản hồi Phase 1.
          </p>
        </section>
      </main>
    </AuroraBackground>
  )
}
