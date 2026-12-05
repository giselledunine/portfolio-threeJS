"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import { useSystemStore } from "@/app/store/useSystemStore";

/* -------------------------------------------------------------------------- */
/*                                   Content                                  */
/* -------------------------------------------------------------------------- */

type Project = {
    name: string;
    category: string;
    tags: string[];
    description: string;
    image: string;
    // Where the row leads. No `href` = not published yet.
    href?: string;
    external?: boolean;
    cta?: string;
    // Home-page section to open when the link goes to "/"
    homeSection?: number;
    // Optional second link to the detailed write-up
    details?: string;
};

const PROJECTS: Project[] = [
    {
        name: "Giselle",
        category: "3D",
        tags: ["Blender", "Mixamo", "Substance 3D", "Three.js"],
        description:
            "Mon premier personnage 3D, créé sur Blender et inspiré de mon style graphique.",
        image: "/giselle-character.png",
        href: "/",
        homeSection: 3,
        cta: "Jouer avec Giselle",
    },
    {
        name: "Chinese Guy",
        category: "3D",
        tags: ["Blender"],
        description: "Nouveau personnage 3D, en cours de réalisation.",
        image: "/chineseGuyV11.png",
        href: "https://overworked.sophiahmamouche.com",
        external: true,
        cta: "Voir le site",
    },
    {
        name: "Bioculture",
        category: "Web",
        tags: ["React", "Node.js", "MongoDB", "AWS"],
        description:
            "Site de e-commerce Bio Culture. Projet sur 2 ans, refonte de la totalité du site en REACT et création d'une API rest pour toute la gestion des achats.",
        image: "/bioculture-screenshot.png",
        href: "https://www.panier-bio-paris.fr/",
        external: true,
        cta: "Voir le site",
        details: "/journey#projects",
    },
    {
        name: "Movies",
        category: "Web",
        tags: ["Next.js", "Prisma", "PostgreSQL", "GSAP"],
        description:
            "Projet backend de gestion de cinéma : réservation de séances et gestion du cinéma en rôle admin.",
        image: "/movies-screenshot.png",
        href: "https://movies.sophiahmamouche.com",
        external: true,
        cta: "Voir le site",
        details: "/journey#projects",
    },
    {
        name: "Minimalistic",
        category: "Web",
        tags: ["Vue.js", "Vuetify", "Firebase"],
        description:
            "Projet de fin de bachelor : site de mentoring avec dashboard de cours et de progression.",
        image: "/minimalistic-screenshot.png",
        href: "https://minimalistic-pegasus-agency.netlify.app/",
        external: true,
        cta: "Voir le site",
        details: "/journey#projects",
    },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/*                                 Project row                                */
/* -------------------------------------------------------------------------- */

function ProjectRow({
    project,
    index,
    active,
    onActivate,
}: {
    project: Project;
    index: number;
    active: boolean;
    onActivate: () => void;
}) {
    const setSection = useSystemStore((state) => state.setSection);
    const available = Boolean(project.href);

    // The whole row is the link: number, big title, tags and an arrow that
    // slides in. An accent line draws itself under the active row.
    const row = (
        <div className="relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 sm:py-8">
            <span className="font-mono text-xs tabular-nums text-primary/40">
                {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex min-w-0 flex-col gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:translate-x-3 group-focus-visible/row:translate-x-3">
                <h2 className="truncate text-3xl font-medium tracking-tight sm:text-5xl">
                    {project.name}
                </h2>
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-primary/50">
                    <span className="text-accent">{project.category}</span>
                    {project.tags.map((tag) => (
                        <span key={tag} className="flex items-center gap-2">
                            <span className="h-0.5 w-0.5 rounded-full bg-primary/40" />
                            {tag}
                        </span>
                    ))}
                </p>
            </div>
            {available ? (
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:border-primary group-hover/row:bg-primary group-hover/row:text-primary-foreground group-focus-visible/row:border-primary group-focus-visible/row:bg-primary group-focus-visible/row:text-primary-foreground">
                    <ArrowUpRight
                        className={`h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            project.external
                                ? "group-hover/row:rotate-0"
                                : "rotate-45 group-hover/row:rotate-45"
                        } group-hover/row:scale-110`}
                    />
                </span>
            ) : (
                <span className="rounded-full border border-primary/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-primary/50">
                    Bientôt
                </span>
            )}
            {/* Track + accent underline */}
            <span className="absolute inset-x-0 bottom-0 h-px bg-primary/10" />
            <span
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active ? "scale-x-100" : "scale-x-0"
                }`}
            />
        </div>
    );

    const rowClassName =
        "group/row block outline-none transition-opacity duration-500";

    return (
        <motion.li
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.8,
                ease: EASE_OUT,
                delay: 0.15 + index * 0.07,
            }}
            onMouseEnter={onActivate}
            onFocus={onActivate}
            className="!block">
            {!available ? (
                <div className={`${rowClassName} cursor-default opacity-60`}>
                    {row}
                </div>
            ) : project.external ? (
                <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className={rowClassName}>
                    {row}
                </a>
            ) : (
                <Link
                    href={project.href!}
                    onClick={() =>
                        project.homeSection !== undefined &&
                        setSection(project.homeSection)
                    }
                    className={rowClassName}>
                    {row}
                </Link>
            )}

            {/* Small screens have no preview panel: show the card inline */}
            <div className="flex flex-col gap-3 pb-8 pt-4 lg:hidden">
                <ProjectPreview project={project} />
            </div>
        </motion.li>
    );
}

/* -------------------------------------------------------------------------- */
/*                               Preview (image)                              */
/* -------------------------------------------------------------------------- */

function ProjectPreview({ project }: { project: Project }) {
    return (
        <>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-primary/10 bg-primary/5">
                <Image
                    src={project.image}
                    alt={`Aperçu du projet ${project.name}`}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                />
            </div>
            <p className="text-sm leading-relaxed text-primary/70">
                {project.description}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
                {project.href && project.cta && (
                    <TextLink
                        href={project.href}
                        external={project.external}
                        homeSection={project.homeSection}>
                        {project.cta}
                    </TextLink>
                )}
                {project.details && (
                    <TextLink href={project.details}>
                        Détails du projet
                    </TextLink>
                )}
            </div>
        </>
    );
}

// Text link with an underline that wipes out and back in on hover.
function TextLink({
    href,
    external,
    homeSection,
    children,
}: {
    href: string;
    external?: boolean;
    homeSection?: number;
    children: React.ReactNode;
}) {
    const setSection = useSystemStore((state) => state.setSection);
    const className =
        "group/link relative inline-flex items-center gap-1.5 pb-1 font-mono text-xs uppercase tracking-[0.14em] text-primary";
    const content = (
        <>
            {children}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-100 bg-primary/30 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-x-0" />
            <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform delay-150 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-x-100" />
        </>
    );

    if (external) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className={className}>
                {content}
            </a>
        );
    }
    return (
        <Link
            href={href}
            onClick={() =>
                homeSection !== undefined && setSection(homeSection)
            }
            className={className}>
            {content}
        </Link>
    );
}

/* -------------------------------------------------------------------------- */
/*                                    Page                                    */
/* -------------------------------------------------------------------------- */

export default function Projects() {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeProject = PROJECTS[activeIndex];

    return (
        <>
            <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-32 sm:px-10">
                <motion.header
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: EASE_OUT }}
                    className="flex flex-col gap-4">
                    <nav
                        aria-label="Fil d'Ariane"
                        className="eyebrow flex items-center gap-2">
                        <Link
                            href="/"
                            className="transition-colors duration-300 hover:text-primary">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-primary">Projects</span>
                    </nav>
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <h1 className="text-5xl font-medium tracking-tight sm:text-7xl">
                            Projects
                        </h1>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary/50">
                            {String(PROJECTS.length).padStart(2, "0")} projets ·
                            3D &amp; Web
                        </p>
                    </div>
                </motion.header>

                <div className="grid gap-x-16 lg:grid-cols-[1fr_minmax(0,26rem)]">
                    {/* Index of links */}
                    <ul className="flex flex-col border-t border-primary/10">
                        {PROJECTS.map((project, index) => (
                            <ProjectRow
                                key={project.name}
                                project={project}
                                index={index}
                                active={index === activeIndex}
                                onActivate={() => setActiveIndex(index)}
                            />
                        ))}
                    </ul>

                    {/* Preview of the hovered project (large screens) */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-28">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeProject.name}
                                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                                    transition={{
                                        duration: 0.35,
                                        ease: EASE_OUT,
                                    }}
                                    className="flex flex-col gap-4">
                                    <ProjectPreview project={activeProject} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </aside>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-4">
                    <TextLink href="/journey">Voir mon parcours</TextLink>
                    <TextLink href="/" homeSection={4}>
                        Me contacter
                    </TextLink>
                </motion.div>
            </main>
            <Footer></Footer>
        </>
    );
}
