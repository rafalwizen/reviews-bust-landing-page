import { Star, TrendingUp, Users, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"

const benefits = [
    {
        icon: Star,
        title: "Więcej opinii",
        description:
            "Zwiększ liczbę opinii w Google o 300% dzięki automatycznym zaproszeniom wysyłanym do zadowolonych klientów.",
        color: "blue",
    },
    {
        icon: TrendingUp,
        title: "Większe zaufanie",
        description: "Buduj wiarygodność swojej firmy poprzez regularny napływ pozytywnych opinii od prawdziwych klientów.",
        color: "teal",
    },
    {
        icon: Zap,
        title: "Prosty system",
        description: "Intuicyjny panel do zarządzania zaproszeniami. Wystarczy kilka kliknięć, aby wysłać link do opinii.",
        color: "indigo",
    },
    {
        icon: Users,
        title: "Lepsza widoczność",
        description: "Więcej opinii oznacza wyższą pozycję w Google Maps i lokalnych wynikach wyszukiwania.",
        color: "cyan",
    },
]

const colorClasses = {
    blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    teal: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    indigo: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    cyan: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
}

export function Benefits() {
    return (
        <section className="bg-gradient-to-b from-blue-50/50 to-white dark:from-blue-950/10 dark:to-gray-950 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <div className="mb-12 text-center">
                    <h2 className="mb-4 text-balance text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                        Dlaczego warto wybrać nasze rozwiązanie?
                    </h2>
                    <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                        Proste narzędzie stworzone specjalnie dla małych i średnich firm, które chcą zwiększyć swoją obecność
                        online.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {benefits.map((benefit, index) => (
                        <Card
                            key={index}
                            className="border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 transition-all hover:shadow-lg hover:-translate-y-1"
                        >
                            <div
                                className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${colorClasses[benefit.color as keyof typeof colorClasses]}`}
                            >
                                <benefit.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">{benefit.title}</h3>
                            <p className="leading-relaxed text-gray-700 dark:text-gray-300">{benefit.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
