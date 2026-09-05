import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import landingImg from "@/assets/project-landing.webp";
import auraImg from "@/assets/project-aura-design.webp";
import marioVideo from "@/assets/project-super-mario-galaxy.mp4";
import botflixVideo from "@/assets/project-botflix.mp4";

const Projects = () => {
    const projects = [
        {
            title: "BotFlix",
            description:
                "Assistente de recomendação de filmes que interpreta descrições livres do usuário (ex: 'algo leve pra assistir num domingo de chuva'). Optei por orquestrar a lógica de IA num workflow n8n em vez de back-end próprio, para desacoplar o front do processamento e iterar rápido nos prompts. O front consome esse workflow e cruza o resultado com a API do TMDB para trazer pôsteres, sinopse e nota reais.",
            tags: ["JavaScript", "n8n", "Google Gemini", "TMDB API", "IA Generativa"],
            demo: "https://alanborgesdev.github.io/botflix-n8n",
            repo: "https://github.com/alanborgesdev/botflix-n8n",
            image: botflixVideo,
        },
        {
            title: "Pet Shop Dev | Landing Page",
            description:
                "Landing page para pet shop com SSR em Next.js, priorizando SEO e performance — o objetivo era garantir que o conteúdo fosse indexável e o carregamento inicial rápido mesmo com imagens pesadas. Implementei lazy loading, animações leves e abordagem mobile-first. Resultado no PageSpeed Insights: 100/100 em Accessibility e SEO, e Performance 95 (mobile) / 100 (desktop).",
            tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "SSR"],
            demo: "https://petdev-landing-nextjs.vercel.app",
            repo: "https://github.com/alanborgesdev/petdev-landing-nextjs",
            image: landingImg,
        },
        {
            title: "Aura Design | Landing Page",
            description:
                "Landing page de conversão construída a partir de um design system próprio (tokens de cor, tipografia e espaçamento documentados). Priorizei hierarquia visual e copy orientada a produto para guiar o usuário até o CTA, com layout mobile-first.",
            tags: ["HTML", "CSS", "JavaScript", "UI Design", "Design System"],
            demo: "https://alanborgesdev.github.io/aura-design/",
            repo: "https://github.com/alanborgesdev/aura-design",
            image: auraImg,
        },
        {
            title: "Super Mario Galaxy | Landing Page Cinematográfica",
            description:
                "Projeto de estudo para explorar motion design avançado em CSS/JS puro: hero em vídeo, carrossel de trailers e transições sincronizadas, tudo sobre um design system próprio com tokens de animação documentados.",
            tags: ["HTML5", "CSS3", "JavaScript", "Motion Design"],
            demo: "https://alanborgesdev.github.io/super-mario-galaxy/",
            repo: "https://github.com/alanborgesdev/super-mario-galaxy",
            image: marioVideo,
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
                                    <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-foreground group-hover:text-primary transition-colors font-mono">
                                        {project.title}
                                    </h3>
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
