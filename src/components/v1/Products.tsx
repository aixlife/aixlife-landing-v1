import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

type Product = {
  name: string;
  tag: string;
  desc: string;
  stack?: string;
  action?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

const PRODUCTS: Product[] = [
  {
    name: "콘텐츠플래닛",
    tag: "영상 제작 시스템",
    desc: "참고 영상 찾기, 기획, 촬영 준비를 AI로 연결하고 전문 편집자가 완성합니다. 실제 제작 영상과 작업 화면을 볼 수 있습니다.",
    action: { label: "영상 제작 사례 보기", href: "https://api.aimax.ai.kr/#works" },
    secondary: { label: "AI 직원 로그인", href: "https://api.aimax.ai.kr/app" },
  },
  {
    name: "AI 사장학교",
    tag: "2기 대기 등록 중",
    desc: "내 일을 맡길 AI 직원을 직접 만들고 팀으로 연결하는 12개월 과정입니다. 2기 입학설명회와 대기 등록 방법을 확인할 수 있습니다.",
    action: { label: "2기 입학 안내 보기", href: "https://aixschool.kr/#admission" },
  },
  {
    name: "고객사 맞춤 AI 자동화",
    tag: "AX 개발",
    desc: "세무법인 경리 상담 관리 웹앱 등 고객사 업무에 맞춘 AI 에이전트와 업무 웹앱을 설계·개발하고 도입까지 지원합니다.",
    stack: "업무 문서 기반 AI 에이전트 · 사람 검토 단계 포함",
  },
  {
    name: "전자계약 · 고객 포털",
    tag: "운영 인프라",
    desc: "교육·개발 고객사와의 계약을 처리하는 전자서명 시스템과 고객사별 교육·자료 포털을 직접 만들어 운영합니다.",
    stack: "sign.aixschool.kr · consulting.aixschool.kr",
  },
];

export function Products() {
  return (
    <section id="products" className="py-32 bg-page border-t border-ink/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-16">
          <h2 className="text-sm font-black tracking-widest text-white uppercase mb-6 inline-block bg-primary px-4 py-1 rounded-full">
            Products
          </h2>
          <h3 className="text-6xl md:text-8xl font-black text-ink tracking-tighter uppercase mb-8">
            만드는 제품
          </h3>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed break-keep text-balance">
            AIMAX는 가르치기만 하지 않습니다. 비개발자 사장님과 조직이 바로 쓰는 AI 직원(에이전트) 제품을 직접 만들고 운영합니다.
          </p>
          <p className="mt-4 text-base text-gray-500 max-w-3xl leading-relaxed">
            AIMAX, operated by MAKEFAMILY Inc. (Korea), builds AI agent products for Korean small businesses and teams, built on Anthropic's Claude.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCTS.map((p) => {
            if (p.action) {
              return (
                <StaggerItem key={p.name}>
                  <div className="flex h-full flex-col rounded-3xl border-2 border-primary bg-surface p-8 md:p-10">
                    <h4 className="mb-4 break-keep text-3xl font-black tracking-tighter text-ink md:text-4xl">{p.name}</h4>
                    <span className="mb-6 inline-flex self-start rounded-full bg-primary/20 px-3 py-1 text-sm font-bold text-brand-light">
                      {p.tag}
                    </span>
                    <p className="mb-6 break-keep text-lg font-medium leading-relaxed text-sub md:text-xl">{p.desc}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                      <Button asChild className="min-h-11 gap-2 px-4 font-bold">
                        <a href={p.action.href} target="_blank" rel="noopener noreferrer">
                          {p.action.label}
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      </Button>
                      {p.secondary && (
                        <a
                          href={p.secondary.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center text-sm font-bold text-brand-light underline underline-offset-4"
                        >
                          {p.secondary.label}
                        </a>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              );
            }

            const Inner = (
              <div className="h-full border-2 border-primary rounded-3xl p-8 md:p-10 group hover:bg-primary transition-colors">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h4 className="text-3xl md:text-4xl font-black text-ink group-hover:text-white tracking-tighter transition-colors break-keep">
                    {p.name}
                  </h4>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 text-brand-light text-sm font-bold mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors">
                  {p.tag}
                </span>
                <p className="text-lg md:text-xl font-medium text-gray-300 group-hover:text-white/80 leading-relaxed break-keep mb-6 transition-colors">
                  {p.desc}
                </p>
                <p className="text-sm font-bold text-gray-500 group-hover:text-white/70 tracking-wide transition-colors">
                  {p.stack}
                </p>
              </div>
            );
            return (
              <StaggerItem key={p.name}>
                {Inner}
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
