import { pages } from "../../libs/routes"
import { Link } from "react-router"

export default function Header() {
    return (
        <header className="outline outline-blue-900 flex justify-between p-4 text-white">
            <div>
                <h1 className="font-bold">
                    Learning-React
                </h1>
            </div>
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