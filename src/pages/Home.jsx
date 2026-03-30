import { About } from "../sections/About";
import { Contact } from "../sections/Contact";
import { Experience } from "../sections/Experience";
import { Hero } from "../sections/Hero";
import { Projects } from "../sections/Projects";
import { Skills } from "../sections/Skills";

export function Home(){
     
    return (
         <div>
            <Hero></Hero>
            <Skills></Skills>
            <Projects></Projects>
            <Experience></Experience>
            <About></About>
            <Contact></Contact>
         </div>
    )
}