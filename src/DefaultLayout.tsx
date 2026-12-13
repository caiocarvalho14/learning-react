import './DefaultLayout.css'
import { Outlet } from 'react-router'

// componentes
import Header from './assets/components/Header'

// tipo que salva todas as props que são passadas no main.tsx
type LayoutProp = {
  title:string
}

export default function DefaultLayout(prop: LayoutProp) {
  return (
    <div className='bg-black text-white'>
      <div className='min-h-screen'>
        <Header />
        <main className='flex justify-center'>
          <div className='container py-7'>

            <h1 className='font-bols'>{prop.title}</h1>
            <Outlet />

          </div>
        </main>
      </div>
      <footer>Footer</footer>
    </div>
  )
}