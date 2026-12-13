import { BsGithub , BsLinkedin } from "react-icons/bs"
import { type ReactNode } from "react"

type FooterLink = {
    title: string,
    link: string, 
    icon: ReactNode
}

const footerLinks : FooterLink[] = [
    {
        title: 'caiocarvalho14',
        link: 'https://github.com/caiocarvalho14',
        icon: <BsGithub/>
    },
    {
        title: 'caiocarvalho14',
        link: 'https://www.linkedin.com/in/caiocarvalho14/',
        icon: <BsLinkedin/>
    }
]

export default function Footer() {
    return (
        <footer className="border-y border-blue-900 flex p-4 gap-5">
            {footerLinks.map((l)=>(
                <a href={l.link} className="flex items-center gap-2" target="_blank"> {l.icon} {l.title}</a>
            ))}
        </footer>
    )
}