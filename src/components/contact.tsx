"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import emailjs from "@emailjs/browser"
import { Loader2, Mail } from "lucide-react"

export function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitStatus("idle")

        try {
            // Replace these with your EmailJS credentials
            await emailjs.send(
                "YOUR_SERVICE_ID",
                "YOUR_TEMPLATE_ID",
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                },
                "YOUR_PUBLIC_KEY",
            )

            setSubmitStatus("success")
            setFormData({ name: "", email: "", message: "" })
        } catch (error) {
            console.error("[v0] EmailJS error:", error)
            setSubmitStatus("error")
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    return (
        <section id="contact" className="bg-secondary/50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-3xl">
                <div className="mb-12 text-center">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                        <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">Skontaktuj się z nami</h2>
                    <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                        Masz pytania? Chcesz dowiedzieć się więcej? Napisz do nas, a odpowiemy najszybciej jak to możliwe.
                    </p>
                </div>

                <Card className="p-6 sm:p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Imię i nazwisko</Label>
                            <Input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Jan Kowalski"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                disabled={isSubmitting}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Adres e-mail</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="jan@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                disabled={isSubmitting}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="message">Wiadomość</Label>
                            <Textarea
                                id="message"
                                name="message"
                                placeholder="Opisz swoją firmę i jak możemy Ci pomóc..."
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                required
                                disabled={isSubmitting}
                                className="resize-none"
                            />
                        </div>

                        {submitStatus === "success" && (
                            <div className="rounded-lg bg-accent/10 p-4 text-sm text-accent">
                                Dziękujemy za wiadomość! Skontaktujemy się z Tobą wkrótce.
                            </div>
                        )}

                        {submitStatus === "error" && (
                            <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
                                Wystąpił błąd podczas wysyłania wiadomości. Spróbuj ponownie.
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Wysyłanie...
                                </>
                            ) : (
                                "Wyślij wiadomość"
                            )}
                        </Button>
                    </form>
                </Card>
            </div>
        </section>
    )
}
