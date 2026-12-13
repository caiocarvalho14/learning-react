import type  { ReactNode }  from "react"

// tipo Page pra armazenar as urls do site
type Page = {
    // nome no header
    displayName: string,
    // url de página
    url: string,
    // titulo da pagina
    pageTitle: string,
    // componente react
    component: ReactNode,
    // 
    navLink: boolean
}

// components
import Home from "../assets/pages/Home"
import Search from "../assets/pages/Search"
import About from "../assets/pages/About"
import NotFound from "../assets/pages/NotFound"

// a variavel links é uma array de objetos do tipo Link
export const pages: Page[] = [
    {
        displayName: "Início",
        url: "home",
        pageTitle: "Início",
        component: <Home/>,
        navLink: true
    },
    {
        displayName: "Pokemóns",
        url: "search",
        pageTitle: "Procurar Pokemóns",
        component: <Search/>,
        navLink: true
    },
    {
        displayName: "Sobre",
        url: "about",
        pageTitle: "Sobre o projeto",
        component: <About/>,
        navLink: true
    },
    {
        displayName: "404",
        url: "not-found",
        pageTitle: "Página não encontrada.",
        component: <NotFound/>,
        navLink: false
    }
]