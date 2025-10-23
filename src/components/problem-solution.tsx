import { AlertCircle, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"

export function ProblemSolution() {
    return (
        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                    {/* Problem */}
                    <Card className="border-red-200 bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-8">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-red-100 dark:bg-red-900/30 px-3 py-1.5 text-sm font-medium text-red-700 dark:text-red-300">
                            <AlertCircle className="h-4 w-4" />
                            <span>Problem</span>
                        </div>

                        <h2 className="mb-4 text-balance text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                            Trudno zdobyć opinie od klientów
                        </h2>

                        <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                            <li className="flex gap-3">
                                <span className="mt-1 text-red-500">•</span>
                                <span>Klienci zapominają zostawić opinię po wizycie</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-1 text-red-500">•</span>
                                <span>Proces zostawiania opinii w Google jest skomplikowany</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-1 text-red-500">•</span>
                                <span>Brak systematycznego sposobu na proszenie o opinie</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-1 text-red-500">•</span>
                                <span>Mała liczba opinii obniża widoczność w wyszukiwarce</span>
                            </li>
                        </ul>
                    </Card>

                    {/* Solution */}
                    <Card className="border-teal-200 bg-gradient-to-br from-teal-50 to-green-50 dark:from-teal-950/20 dark:to-green-950/20 p-8">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-teal-100 dark:bg-teal-900/30 px-3 py-1.5 text-sm font-medium text-teal-700 dark:text-teal-300">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Rozwiązanie</span>
                        </div>

                        <h2 className="mb-4 text-balance text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                            Automatyzacja zbierania opinii
                        </h2>

                        <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                            <li className="flex gap-3">
                                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-teal-500" />
                                <span>Wysyłaj automatyczne zaproszenia do opinii po każdej wizycie</span>
                            </li>
                            <li className="flex gap-3">
                                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-teal-500" />
                                <span>Prosty link prowadzący bezpośrednio do formularza opinii Google</span>
                            </li>
                            <li className="flex gap-3">
                                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-teal-500" />
                                <span>Zwiększ liczbę opinii o 300% w ciągu pierwszego miesiąca</span>
                            </li>
                            <li className="flex gap-3">
                                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-teal-500" />
                                <span>Popraw swoją pozycję w wynikach wyszukiwania lokalnego</span>
                            </li>
                        </ul>
                    </Card>
                </div>
            </div>
        </section>
    )
}
