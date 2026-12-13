import { pages } from "../libs/routes"
import { Link } from "react-router"
import GradientText from "./GradientText"
import { FaReact } from "react-icons/fa";

export default function Header() {
    return (
        <header className="outline outline-blue-900 flex justify-between items-center p-4 text-white ">
            <div className="">
                <h1 className="font-bold flex items-center gap-2">
                    <GradientText
                        colors={["#FECA1B", "#365EA1"]}
                        animationSpeed={1}
                        variant="linear"
                        glow={0}
                    >
                        Learning React
                    </GradientText>
                    <FaReact color="cyan"/>
                </h1>
            </div>
            <a href="https://pokeapi.co/" target="_blank"><img src="pokeapi.png" alt="" className="h-10" /></a>
            <div>
                <ul className="flex gap-5">
                    {/* iterar sobre a array links */}
                    {pages.filter((p) => (p.navLink == true)).map((l) => (
                        <Link to={`/${l.url}`}>{l.displayName}</Link>
                    ))}

                </ul>
            </div>
        </header>
    )
}