import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import movieflixImg from "@/assets/project-movieflix.webp";
import syntaxWearImg from "@/assets/project-syntax-wear.webp";
import landingImg from "@/assets/project-landing.webp";
import auraImg from "@/assets/project-aura-design.webp";
import psicologaImg from "@/assets/project-psicologa.webp";
import scoreflowImg from "@/assets/project-scoreflow.webp";

const Projects = () => {
    const projects = [
        {
            title: "ScoreFlow",
            description:
                "Plataforma para encontrar e abrir partituras em PDF, com busca, filtros e o Maestro, assistente com IA que responde perguntas sobre o catálogo. A área do administrador pode ser testada como visitante, sem senha e sem alterar dados. Nota 100 em acessibilidade no Lighthouse nas páginas de lista e da música.",
            tags: [
                "React",
                "TypeScript",
                "Node.js",
                "Fastify",
                "Prisma",
                "PostgreSQL",
                "LangChain",
                "Gemini",
                "JWT",
                "Vitest",
            ],
            demo: "https://scoreflow-frontend-one.vercel.app",
            repo: "https://github.com/alanborgesdev/scoreflow-frontend",
            image: scoreflowImg,
        },

        {
            title: "MovieFlix API",
            description:
                "API REST para gerenciar filmes, feita com Node.js, Express, Prisma e PostgreSQL. Roda em Docker e tem documentação interativa com Swagger. O primeiro acesso pode levar cerca de um minuto.",
            tags: [
                "Node.js",
                "Express",
                "TypeScript",
                "Prisma",
                "PostgreSQL",
                "Docker",
                "Swagger",
            ],
            demo: "https://movieflix-api-kt35.onrender.com/docs",
            repo: "https://github.com/alanborgesdev/movieflix-api",
            image: movieflixImg,
        },
        {
            title: "Syntax Wear",
            status: "Em desenvolvimento",
            description:
                "Syntax Wear é uma vitrine de e-commerce de calçados com catálogo, páginas de categoria e detalhe de produto, carrinho persistido no navegador e estimativa de frete por CEP via ViaCEP. Inclui telas de login e cadastro com validação de formulários.",
            tags: [
                "React",
                "TypeScript",
                "TanStack Router",
                "Tailwind CSS",
                "Zod",
            ],
            demo: "https://syntax-wear-app-rose.vercel.app",
            repo: "https://github.com/alanborgesdev/syntax-wear-app",
            image: syntaxWearImg,
        },
        {
            title: "Pet Shop Dev | Landing Page",
            description:
                "Projeto de portfólio: landing page de pet shop com SSR em Next.js, priorizando SEO e performance. Usei lazy loading, animações leves e abordagem mobile-first. Resultado no PageSpeed Insights: 100/100 em Accessibility e SEO, e Performance 95 no mobile e 100 no desktop.",
            tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "SSR"],
            demo: "https://alanborgesdev-petdev.vercel.app",
            repo: "https://github.com/alanborgesdev/petdev-landing-nextjs",
            image: landingImg,
        },
        {
            title: "Aura Design | Landing Page",
            description:
                "Projeto de portfólio: landing page com design system em variáveis CSS para cores, tipografia e espaçamento, hierarquia visual pensada para guiar até o CTA e layout mobile-first.",
            tags: ["HTML", "CSS", "JavaScript", "UI Design", "Design System"],
            demo: "https://alanborgesdev.github.io/aura-design/",
            repo: "https://github.com/alanborgesdev/aura-design",
            image: auraImg,
        },
        {
            title: "Landing Page | Psicóloga",
            description:
                "Proposta de site institucional para psicóloga clínica, não contratada, com dados fictícios. Foco em acessibilidade, SEO e conversão para agendamento, em layout responsivo e mobile-first.",
            tags: ["HTML", "CSS", "JavaScript", "Acessibilidade", "SEO"],
            demo: "https://alanborgesdev.github.io/preview-psicologa/",
            repo: "https://github.com/alanborgesdev/preview-psicologa",
            image: psicologaImg,
        },
    ];

    return (
        <section id="projects" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center">
                        <span className="text-accent">{">"}</span> Meus Projetos
                    </h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                                className="glass-card shadow-card rounded-xl overflow-hidden hover:shadow-glow transition-all duration-300 group flex flex-col border-primary/20 hover:border-primary/40"
                            >
                                <div className="relative aspect-video w-full overflow-hidden bg-muted">
                                    {/* Verifica se o caminho do arquivo termina com '.mp4' para decidir a tag a usar */}
                                    {project.image.endsWith(".mp4") ? (
                                        <video
                                            src={project.image}
                                            // 🚀 CORREÇÃO DE PERFORMANCE: IMPEDE O DOWNLOAD INICIAL
                                            preload="none"
                                            // ❌ O 'poster' foi removido, a área do vídeo aparecerá preta.
                                            aria-label={`Preview do projeto ${project.title}`}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            autoPlay // Inicia a reprodução automaticamente (só depois de carregado)
                                            loop // Faz o vídeo repetir
                                            muted // Necessário para autoplay na maioria dos navegadores
                                            playsInline // Melhora a compatibilidade móvel
                                        >
                                            {/* ♿ CORREÇÃO DE ACESSIBILIDADE: Adiciona a tag track para legendas */}
                                            <track
                                                kind="captions"
                                                // Cria o caminho para o arquivo .vtt (você precisa criar este arquivo)
                                                src={`/assets/${project.title
                                                    .toLowerCase()
                                                    .replace(
                                                        / /g,
                                                        "-",
                                                    )}-captions.vtt`}
                                                label="Português"
                                                default
                                            />
                                            Seu navegador não suporta a tag de
                                            vídeo.
                                        </video>
                                    ) : (
                                        <img
                                            src={project.image}
                                            alt={`Preview do projeto ${project.title}`}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            loading="lazy"
                                        />
                                    )}
                                </div>

                                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                                    <div className="flex flex-col items-start gap-2 mb-2 sm:mb-3">
                                        <h3 className="text-lg sm:text-xl font-semibold text-foreground group-hover:text-primary transition-colors font-mono">
                                            {project.title}
                                        </h3>
                                        {project.status && (
                                            <Badge
                                                variant="secondary"
                                                className="px-2 py-0.5 text-xs bg-accent/10 text-foreground border border-accent/40 font-mono"
                                            >
                                                {project.status}
                                            </Badge>
                                        )}
                                    </div>
                                    <p className="text-sm sm:text-base text-muted-foreground mb-4 flex-grow">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map((tag) => (
                                            <Badge
                                                key={tag}
                                                variant="secondary"
                                                className="px-2 py-1 text-xs bg-primary/10 text-foreground border border-primary/30 font-mono"
                                            >
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4 border-t border-border/50">
                                        {project.demo !== "none" && (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="flex-1 border-primary bg-primary/10 text-foreground hover:bg-primary hover:text-primary-foreground font-mono font-semibold transition-colors"
                                                asChild
                                            >
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <ExternalLink
                                                        size={16}
                                                        className="mr-2"
                                                    />
                                                    Demo
                                                </a>
                                            </Button>
                                        )}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="flex-1 border-primary bg-primary/10 text-foreground hover:bg-primary hover:text-primary-foreground font-mono font-semibold transition-colors"
                                            asChild
                                        >
                                            <a
                                                href={project.repo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <Github
                                                    size={16}
                                                    className="mr-2"
                                                />
                                                Código
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
