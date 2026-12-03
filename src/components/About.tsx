import { motion } from "framer-motion";
import { Code2, Layout, Server } from "lucide-react";

const About = () => {
    const highlights = [
        {
            icon: <Code2 className="w-6 h-6" />,
            title: "Código Limpo",
            description:
                "Componentização e legibilidade pensadas para um time evoluir o projeto sem fricção",
        },
        {
            icon: <Layout className="w-6 h-6" />,
            title: "Experiência do Usuário",
            description:
                "Interfaces mobile-first e acessíveis, com 100/100 em Acessibilidade e SEO no PageSpeed Insights",
        },
        {
            icon: <Server className="w-6 h-6" />,
            title: "Back-end e APIs",
            description:
                "APIs REST com Node.js, Prisma e PostgreSQL, rodando em Docker e documentadas com Swagger",
        },
    ];

    return (
        <section id="about" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center">
                        <span className="text-accent">{">"}</span> Sobre Mim
                    </h2>

                    <div className="glass-card shadow-card rounded-xl md:rounded-2xl p-6 sm:p-8 mb-6 md:mb-8 border border-primary/20">
                        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 md:mb-6">
                            Sou um desenvolvedor Full Stack com foco em
                            transformar problemas reais em soluções web
                            funcionais, responsivas e bem construídas, do
                            front-end ao back-end. Trabalho principalmente com
                            React, TypeScript e Node.js, com Tailwind CSS e
                            PostgreSQL, aplicando lógica sólida e boas práticas
                            de código limpo.
                        </p>
                        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                            Antes de migrar para tecnologia, passei anos
                            resolvendo problemas em ambientes
                            multidisciplinares: gestão de demandas, suporte a
                            usuários e diagnóstico técnico. Essa trajetória me
                            deu disciplina e uma abordagem orientada a solução,
                            que hoje aplico no desenvolvimento de software,
                            sempre buscando código legível, escalável e fácil de
                            evoluir em equipe.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                        {highlights.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                                className="glass-card shadow-card rounded-xl p-6 hover:shadow-glow hover:border-primary/40 transition-all duration-300 group border border-primary/20"
                            >
                                <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4 group-hover:shadow-glow transition-all text-primary-foreground">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-2 font-mono text-foreground">
                                    {item.title}
                                </h3>
                                <p className="text-muted-foreground">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
