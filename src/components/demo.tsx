import { Card } from "@/components/ui/card"

export function Demo() {
    return (
        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <div className="mb-12 text-center">
                    <h2 className="mb-4 text-balance text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                        Zobacz jak to działa
                    </h2>
                    <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                        Intuicyjny interfejs zaprojektowany z myślą o prostocie i efektywności.
                    </p>
                </div>

                <Card className="overflow-hidden border-gray-200 dark:border-gray-800">
                    <div className="aspect-video w-full bg-gradient-to-br from-blue-400/30 via-teal-300/20 to-cyan-400/30">
                        <img
                            src="/modern-dashboard-interface-for-review-collection-a.jpg"
                            alt="Zrzut ekranu aplikacji do zbierania opinii"
                            className="h-full w-full object-cover"
                        />
                    </div>
                </Card>

                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                    <Card className="border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-gray-900 p-6 text-center">
                        <div className="mb-2 text-3xl font-bold text-blue-600 dark:text-blue-400">1</div>
                        <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">Dodaj klientów</h3>
                        <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                            Wprowadź dane kontaktowe zadowolonych klientów
                        </p>
                    </Card>

                    <Card className="border-teal-200 dark:border-teal-800 bg-gradient-to-br from-teal-50 to-white dark:from-teal-950/20 dark:to-gray-900 p-6 text-center">
                        <div className="mb-2 text-3xl font-bold text-teal-600 dark:text-teal-400">2</div>
                        <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">Wyślij zaproszenie</h3>
                        <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                            Automatycznie wyślij link do formularza opinii
                        </p>
                    </Card>

                    <Card className="border-cyan-200 dark:border-cyan-800 bg-gradient-to-br from-cyan-50 to-white dark:from-cyan-950/20 dark:to-gray-900 p-6 text-center">
                        <div className="mb-2 text-3xl font-bold text-cyan-600 dark:text-cyan-400">3</div>
                        <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">Zbieraj opinie</h3>
                        <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                            Obserwuj wzrost liczby opinii w Google
                        </p>
                    </Card>
                </div>
            </div>
        </section>
    )
}
