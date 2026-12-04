import { Footer } from "./components/layout/Footer"
import { Navbar } from "./components/layout/NavBar"
import { CoverModal } from "./components/layout/CoverModal"

import { Hero } from "./sections/Hero"
import { Introduction } from './sections/Introduction'
import { Context } from './sections/Context'
import { Causes } from './sections/Causes'
import { Contributions } from './sections/Contributions'
import { Discoveries } from './sections/Discoveries'
import { Characters } from './sections/Characters'
import { Consequences } from './sections/Consequences'
import { Legacy } from './sections/Legacy'
import { Conclusions } from './sections/Conclusions'


function App()
{
    return (
        <>
            <CoverModal />
            <Navbar />
            <main>
                <Hero/>
                <Introduction />
                <Context />
                <Causes />
                <Contributions />
                <Discoveries />
                <Characters />
                <Consequences />
                <Legacy />
                <Conclusions />
            </main>
            <Footer />
        </>
    )
}

export default App