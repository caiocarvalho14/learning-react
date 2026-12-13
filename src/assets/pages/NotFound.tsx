import FuzzyText from "../../components/FuzzyText"
import StarBorder from "../../components/StarBorder"
import { Link } from "react-router"

export default function NotFound() {
    return (

        <div className="bg-black min-h-screen flex justify-center flex-col items-center gap-4">
            <FuzzyText
                colorSplit={0}
                trigger="hover"
                direction="horizontal"
                baseIntensity={0.2}
                hoverIntensity={0.1}
                fuzzRange={30}
                sliceSize={1}
                fps={60}
                transitionDuration={0}
                intro
                introDuration={1400}
                letterSpacing={0}
                enableHover
                clickEffect={false}
                glitchMode={false}
                glitchInterval={2000}
                glitchDuration={200}
                color="white"
                fontSize={70}
            >
                404
            </FuzzyText>
            <FuzzyText
                colorSplit={0}
                trigger="hover"
                direction="horizontal"
                baseIntensity={0.2}
                hoverIntensity={0}
                fuzzRange={10}
                sliceSize={1}
                fps={60}
                transitionDuration={0}
                intro
                introDuration={1400}
                letterSpacing={0}
                enableHover
                clickEffect={false}
                glitchMode={false}
                glitchInterval={2000}
                glitchDuration={200}
                color="white"
                className=""
                fontSize={30}
            >
                Página não encontrada.
            </FuzzyText>

            <Link to={'/home'}>
                <StarBorder>
                    Voltar
                </StarBorder>
            </Link>

        </div>
    )
}