"use client"

import { Button } from "@/components/ui/button"
import { Stethoscope, Sparkles, Bot, Heart, Shield, Clock, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen gradient-bg">
      

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Stethoscope className="h-12 w-12 text-primary" />
            <h1 className="text-5xl md:text-6xl font-bold text-balance">MedAssist AI</h1>
          </div>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Your intelligent medical companion for symptom analysis and health insights powered by advanced AI
          </p>
          <div className="flex justify-center">
            <Button size="lg" className="text-lg px-8 py-6" onClick={() => router.push("/assistant")}>
              Start Analysis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Advanced Medical AI Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the future of healthcare with our comprehensive AI-powered medical assistant
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="glass-card p-8 rounded-xl text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Symptom Analysis</h3>
              <p className="text-muted-foreground">
                Advanced symptom checker that analyzes your health concerns and provides intelligent insights
              </p>
            </div>

            <div className="glass-card p-8 rounded-xl text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bot className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">AI Medical Chat</h3>
              <p className="text-muted-foreground">
                Interactive AI assistant trained on medical knowledge to answer your health questions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose MedAssist AI?</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Personalized Care</h3>
                    <p className="text-muted-foreground">
                      Tailored health insights based on your specific symptoms and medical history
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Secure & Private</h3>
                    <p className="text-muted-foreground">
                      Your health data is protected with enterprise-grade security and privacy measures
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">24/7 Availability</h3>
                    <p className="text-muted-foreground">
                      Access medical insights anytime, anywhere with our always-available AI assistant
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-xl text-center">
              <Stethoscope className="h-24 w-24 text-primary mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Advanced AI Technology</h3>
              <p className="text-muted-foreground">
                Powered by cutting-edge artificial intelligence to provide accurate medical insights and personalized
                health recommendations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="glass-card p-12 rounded-xl max-w-4xl mx-auto">
            <Stethoscope className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience AI-Powered Healthcare?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get instant medical insights and personalized health guidance with our advanced AI assistant
            </p>
            <Button size="lg" className="text-lg px-12 py-6" onClick={() => router.push("/assistant")}>
              Start Your Health Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
