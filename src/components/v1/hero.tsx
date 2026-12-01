"use client"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { NeuralNetworkBackground } from "@/components/ui/NeuralNetworkBackground"

const words = ["전문가로", "리더로", "혁신가로"]

export function Hero() {
  const [currentWord, setCurrentWord] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % words.length)
        setIsAnimating(false)
      }, 400)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-page text-ink overflow-hidden">
      {/* Neural Network Background */}
      <NeuralNetworkBackground />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent via-50% to-page/70 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <div className="max-w-5xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-brand-light opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-light" />
            </span>
            <span className="text-sm font-medium text-brand-light uppercase tracking-widest">
              AI 에이전트 제품 · AI 교육
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl font-heading font-black tracking-tighter uppercase leading-[0.85] mb-8">
            <span className="block text-ink">당신의 조직을</span>
            <span className="block mt-2">
              <span className="text-ink">AI </span>
              <span 
                className={`inline-block text-brand-light transition-all duration-400 ${isAnimating ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"}`}
              >
                {words[currentWord]}
              </span>
            </span>
            <span className="block text-ink mt-2">성장시킵니다</span>
          </h1>

          <div className="mb-6 space-y-1">
            <p className="text-lg font-bold text-ink">메인 강사 나민수</p>
            <p className="text-sm font-medium text-sub sm:text-base">AI 사장학교 대표 &amp; 메이크패밀리 CPO</p>
            <a
              href="https://open.kakao.com/me/naminsoo_ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-bold text-brand-light underline underline-offset-4"
            >
              나민수 1:1 카카오톡
            </a>
          </div>

          {/* Definition Line */}
          <p className="text-base md:text-lg text-brand-light/80 font-medium mb-6 tracking-wide">
            사람이 방향을 잡고, AI가 실행합니다 — AI 직원(에이전트) 제품을 만들고 가르치는 기업
          </p>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-sub max-w-2xl leading-relaxed mb-12 break-keep text-balance">
            600시간+ 강의, 기업·공공기관 교육 1,500명+, 누적 수강생 5,000명+.
            <br className="hidden sm:block" />
            실무 중심 AI 교육으로 조직의 생산성을 혁신합니다.
          </p>

          {/* CTA Buttons — semantic <a> for crawlers, JS scroll for UX */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://pf.kakao.com/_LVxlXxj/chat" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="h-14 px-10 text-base font-bold tracking-wide flex items-center gap-2"
                asChild={false}
              >
                교육 상담 받기
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
            <a href="#portfolio" onClick={(e) => { e.preventDefault(); scrollTo("#portfolio"); }}>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-10 text-base font-bold tracking-wide text-ink border-ink/20 hover:bg-ink/10 hover:text-ink"
                asChild={false}
              >
                교육 실적 보기
              </Button>
            </a>
          </div>
        </div>

        {/* Lecture photo */}
        <figure className="relative">
          <img
            src="/images/lecture/hero-dual-brain.webp"
            alt="나민수 강사가 연단에서 AI 강연을 하는 모습"
            className="w-full aspect-[4/3] lg:aspect-[4/5] object-cover rounded-3xl shadow-2xl border border-line"
            fetchPriority="high"
          />
          <figcaption className="absolute left-4 bottom-4 px-3 py-1.5 rounded-full bg-page/85 backdrop-blur text-xs md:text-sm font-bold text-ink">
            현장 강연 · DUAL BRAIN
          </figcaption>
        </figure>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
      </div>
    </section>
  )
}
