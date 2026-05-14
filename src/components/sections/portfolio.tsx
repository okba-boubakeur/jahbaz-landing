"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/LanguageContext"
import { cn } from "@/lib/utils"

interface Project {
    id: string
    title: string
    description: string
    longDescription: string
    categories: string[]
    technologies: string[]
    image: string
    gradient: string
}



interface ProjectCardProps {
    project: Project
    index: number
    onSelect: (project: Project) => void
}

const ProjectCard = ({ project, index, onSelect }: ProjectCardProps) => {
    const { isRTL } = useLanguage()

    return (
        <motion.div
            className="group relative overflow-hidden rounded-2xl border border-border bg-card cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            onClick={() => onSelect(project)}
        >
            {/* Image */}
            <div className="relative h-48 md:h-56 overflow-hidden">
                <div className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-80",
                    project.gradient
                )} />
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                    </h3>
                    {isRTL ? (
                        <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:-translate-x-1 transition-all" />
                    ) : (
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    )}
                </div>

                <p className="text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                </p>

                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                    {project.categories.map((category) => (
                        <span
                            key={category}
                            className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary"
                        >
                            {category}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

interface ProjectModalProps {
    project: Project | null
    onClose: () => void
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
    const { isRTL } = useLanguage()

    if (!project) return null

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

            {/* Modal */}
            <motion.div
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Image */}
                <div className="relative h-64 md:h-80 overflow-hidden rounded-t-2xl">
                    <div className={cn(
                        "absolute inset-0 bg-gradient-to-br opacity-60",
                        project.gradient
                    )} />
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />

                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} p-2 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-colors`}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                        {project.categories.map((category) => (
                            <Badge key={category} variant="outline" className="capitalize">
                                {category}
                            </Badge>
                        ))}
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                        {project.title}
                    </h2>

                    <p className="text-lg text-muted-foreground mb-6">
                        {project.longDescription}
                    </p>

                    {/* Technologies */}
                    <div className="mb-6">
                        <h4 className="text-sm font-medium text-foreground mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}

export function Portfolio() {
    const { t, language, isRTL } = useLanguage()
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    const projects: Project[] = [
        {
            id: "ai-tutor-platform",
            title: t('project.tutor.title'),
            description: t('project.tutor.desc'),
            longDescription: t('project.tutor.longDesc'),
            categories: ["AI", "Education"],
            technologies: ["LangChain", "OpenAI", "Next.js", "PostgreSQL"],
            image: "https://foursquarefurniture.uk/cdn/shop/articles/7508714a9e2849cfc6168508b8106f23_2048x.jpg?v=1563395424",
            gradient: "from-emerald-500/20 to-teal-500/20",
        },
        {
            id: "ai-document-processing",
            title: t('project.doc.title'),
            description: t('project.doc.desc'),
            longDescription: t('project.doc.longDesc'),
            categories: ["AI", "Translation"],
            technologies: ["OfficeSuites", "OpenRouter", "React", "Electron", "Node.js"],
            image: "https://static.vecteezy.com/system/resources/thumbnails/039/595/316/small/ai-generated-extreme-close-up-of-stacked-office-documents-held-together-by-a-paper-clip-folder-ai-generated-photo.jpg",
            gradient: "from-blue-500/20 to-indigo-500/20",
        },
        {
            id: "ai-consumer-companion",
            title: t('project.consumer.title'),
            description: t('project.consumer.desc'),
            longDescription: t('project.consumer.longDesc'),
            categories: ["Mobile", "AI Analysis"],
            technologies: ["Flutter", "Supabase", "Google-ML-KIT", "OCR"],
            image: "https://assets.scandit.com/400x500/11f7ad68b8/retailgrocery_selfscanningcustomer_iphone12_fin1_0623-1024x683.jpg/m/640x0/smart/filters:quality(80):format(jpeg)",
            gradient: "from-purple-500/20 to-pink-500/20",
        },
        {
            id: "delti-q-queue",
            title: t('project.queue.title'),
            description: t('project.queue.desc'),
            longDescription: t('project.queue.longDesc'),
            categories: ["Mobile", "IoT"],
            technologies: ["React", "Node.js", "Web Speech API", "OCR", "QR-Code", "Supabase", "Electron"],
            image: "https://delti-queue.netlify.app/landing-page-images/hero.png",
            gradient: "from-orange-500/20 to-amber-500/20",
        },
        {
            id: "modem-config-agent",
            title: t('project.modem.title'),
            description: t('project.modem.desc'),
            longDescription: t('project.modem.longDesc'),
            categories: ["AI Agent", "IoT"],
            technologies: ["React", "OpenRouter", "Node.js", "Supabase", "Playwright", "Electron"],
            image: "https://images.prismic.io/ekwateur-edito/48da482f-c6bf-40f7-a410-b4cd3f0fa7f3_conso-box-internet.png?auto=compress,format",
            gradient: "from-cyan-500/20 to-blue-500/20",
        },
        {
            id: "jahbaz-studio",
            title: t('project.studio.title'),
            description: t('project.studio.desc'),
            longDescription: t('project.studio.longDesc'),
            categories: ["SaaS", "AI Platform"],
            technologies: ["React", "Supabase", "OpenRouter", "Web Speech API"],
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80",
            gradient: "from-green-500/20 to-emerald-500/20",
        }
    ]

    return (
        <section id="portfolio" className="py-20 md:py-32 px-4 bg-muted/30" key={language}>
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                            {t('portfolio.badge')}
                        </span>
                    </motion.div>

                    <motion.h2
                        className="text-3xl md:text-5xl font-bold text-foreground mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        {t('portfolio.title')}
                    </motion.h2>

                    <motion.p
                        className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        {t('portfolio.subtitle')}
                    </motion.p>
                </div>

                {/* Projects Grid */}
                <motion.div
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    layout
                >
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            onSelect={setSelectedProject}
                        />
                    ))}
                </motion.div>

                {/* Additional services note */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    <p className="text-muted-foreground mb-4 text-lg">
                        {t('portfolio.viewAll')}
                    </p>
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        {t('contact.subtitle')}
                        {isRTL ? <ArrowLeft className="w-4 h-4 mr-2" /> : <ArrowRight className="w-4 h-4 ml-2" />}
                    </Button>
                </motion.div>
            </div>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    )
}
