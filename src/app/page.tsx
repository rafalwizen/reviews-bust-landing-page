import { Hero } from "@/components/hero"
import { ProblemSolution } from "@/components/problem-solution"
import { Benefits } from "@/components/benefits"
import { Demo } from "@/components/demo"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
    return (
        <main className="min-h-screen">
            <Hero />
            <ProblemSolution />
            <Benefits />
            <Demo />
            <Contact />
            <Footer />
        </main>
    )
}
