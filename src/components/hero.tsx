"use client"

import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

export function Hero() {
    const scrollToContact = () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-accent/10 via-background to-accent/5 px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
                        <Star className="h-4 w-4 fill-accent" />
                        <span>Zwiększ liczbę opinii w Google</span>
                    </div>

                    <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                        Zbieraj więcej opinii od zadowolonych klientów
                    </h1>

                    <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
                        Proste narzędzie dla restauracji, salonów i sklepów do automatycznego zbierania pozytywnych opinii w Google.
                        Zwiększ swoją widoczność online w kilka minut.
                    </p>

                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Button
                            size="lg"
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
                            onClick={scrollToContact}
                        >
                            Rozpocznij za darmo
                        </Button>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent" onClick={scrollToContact}>
                            Dowiedz się więcej
                        </Button>
                    </div>
                </div>
            </div>

            <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
        </section>
    )
}
