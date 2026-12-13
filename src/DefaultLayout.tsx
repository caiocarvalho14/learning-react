import './DefaultLayout.css'
import { Outlet } from 'react-router'
import SplitText from './components/SplitText'

// componentes
import Header from './components/Header'
import Footer from './components/Footer'

// tipo que salva todas as props que são passadas no main.tsx
type LayoutProp = {
  title: string
}

export default function DefaultLayout(prop: LayoutProp) {
  return (
    <div className='bg-black text-white'>
      <div className='min-h-screen'>
        <Header />
        <main className='flex justify-center min-h-222'>
          <div className='container p-7 border-x border-dashed border-blue-900 '>

            <div className='border-b border-blue-900 border-dashed mb-10'>
              <SplitText
                text={prop.title}
                className="text-2xl font-semibold text-center"
                effect="blur"
                splitType="chars"
                delay={50}
                duration={1.25}
                staggerFrom="start"
                trigger="view"
                hoverEffect="lift"
                loop={false}
                loopDelay={1.5}
                mask={false}
                threshold={0.1}
                rootMargin="-10px"
                textAlign="center"
              />
            </div>

            <Outlet />

          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}