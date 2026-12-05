"use client";

import { useRef } from "react";
import Image from "next/image";
import Footer from "@/components/Footer";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                   Content                                  */
/* -------------------------------------------------------------------------- */

const SKILLS = [
    {
        title: "Développement Web",
        skills: ["Javascript", "HTML/CSS", "PHP", "Python"],
    },
    { title: "Conception 3D", skills: ["Three.JS", "Blender"] },
    {
        title: "Frameworks",
        skills: [
            "React.JS",
            "Vue.JS",
            "Svelte",
            "Express.JS",
            "Vite",
            "Next.JS",
        ],
    },
    {
        title: "Outils Front",
        skills: ["Gsap", "Tailwind.css", "Material.UI", "Vuetify", "Shadcn"],
    },
    {
        title: "Outils Back",
        skills: ["Zustand", "Next-auth", "Axios", "JWT", "etc..."],
    },
    {
        title: "Database",
        skills: ["Mongodb", "PostgreSQL/SQL", "Firebase", "AWS", "etc..."],
    },
    { title: "Testing", skills: ["Jest", "Cypress"] },
    { title: "Devops", skills: ["Git", "Jira"] },
    { title: "Gestion de projets", skills: ["Méthode agile", "Kanban"] },
    {
        title: "Déploiement",
        skills: ["Docker", "Git action", "Git workflow", "Cloud formations"],
    },
    {
        title: "UX/UI",
        skills: ["Figma", "Photoshop", "Indesign", "After-effect", "etc..."],
    },
];

type Experience = {
    company: string;
    logo: string;
    logoClassName?: string;
    period: string;
    years: string;
    role: string;
    stack: string[];
    missions: string[];
};

const EXPERIENCES: Experience[] = [
    {
        company: "Freelance",
        logo: "/portfolio-profil.svg",
        logoClassName: "dark:invert",
        period: "octobre 2023 - aujourd'hui",
        years: "2023 — Présent",
        role: "Développeuse Web full-stack en freelance depuis l'obtention de mon diplôme",
        stack: [
            "ReactJS",
            "VueJS",
            "NextJS",
            "NodeJS",
            "PHP",
            "ViteJS",
            "Jest",
            "Docker",
            "Github",
            "Blender",
        ],
        missions: [
            "Maintenance d'anciens projects",
            "Création 3D",
            "Site vitrine et outils de gestion",
        ],
    },
    {
        company: "Withings",
        logo: "/withings.png",
        period: "mars 2023 - septembre 2024",
        years: "2023 — 2024",
        role: "Développeuse Web full-stack en alternance au sein de la team Web-app de Withings",
        stack: [
            "ReactJS",
            "NodeJS",
            "PHP",
            "ViteJS",
            "Jest",
            "Docker",
            "Github",
        ],
        missions: [
            "Refonte de la totalité d’une application en interne",
            "Recherche de solutions techniques adaptées aux besoins avec des outils modernes",
            "Choix UI/UX pertinents",
        ],
    },
    {
        company: "Bridge",
        logo: "/bridge.jpeg",
        period: "octobre 2022 - janvier 2023",
        years: "2022 — 2023",
        role: "Développeuse Back-end support en alternance au sein de Bridge API",
        stack: ["NodeJS", "Outils de Monitoring"],
        missions: [
            "Résolution de problèmes",
            "Monitoring et création de nouvelles features backend",
        ],
    },
    {
        company: "Bioculture",
        logo: "/bioculture.jpeg",
        period: "septembre 2020 - juillet 2022",
        years: "2020 — 2022",
        role: "Développeuse Fullstack dans une équipe de deux puis en autonomie",
        stack: [
            "ReactJS",
            "NodeJS",
            "API-Rest",
            "ExpressJS",
            "AWS",
            "MaterialUI",
            "Github",
        ],
        missions: [
            "Refonte de la totalité du site de e-commerce en REACT pour le front",
            "Conception d'une API Rest en NodeJS pour la gestion de toutes les logiques back du site, création de fiches produits, gestion des commandes, statistiques des recettes.",
            "Choix UI/UX pertinents et modernisation",
        ],
    },
];

type Tech = { name: string; logo: string; className?: string };

type Project = {
    name: string;
    logo: string;
    logoClassName?: string;
    href: string;
    screenshot: string;
    description: string;
    features: string[];
    techGroups: { title?: string; items: Tech[] }[];
};

const PROJECTS: Project[] = [
    {
        name: "Bioculture",
        logo: "/bioculture.jpeg",
        logoClassName: "rounded-md",
        href: "https://www.panier-bio-paris.fr/",
        screenshot: "/bioculture-screenshot.png",
        description:
            "Site de e-commerce Bio Culture. Projet sur 2 ans, refonte de la totalité du site en REACT et création d'une API rest pour toute la gestion des achats.",
        features: [
            "Authentification User",
            "Implémentation modes de paiement divers",
            "Création des fiches produits",
            "Tunnel d'achat, choix de livraison et panier",
            "Gestion de la Newsletter avec MailChimp",
        ],
        techGroups: [
            {
                title: "Front (E-commerce Website)",
                items: [
                    { name: "Reactjs", logo: "/react_logo.png" },
                    { name: "MaterialUI", logo: "/material_ui_logo.png" },
                    {
                        name: "Axios",
                        logo: "/axios_logo.svg",
                        className: "dark:invert",
                    },
                ],
            },
            {
                title: "Back (Node Back Office)",
                items: [
                    { name: "NoSQL Mongodb", logo: "/mongodb.png" },
                    {
                        name: "Authentification JWT",
                        logo: "/jwt_logo.svg",
                        className: "invert dark:invert-0",
                    },
                    { name: "API REST Nodejs", logo: "/nodejs_logo.png" },
                    { name: "Hébergement AWS", logo: "/aws_logo.png" },
                    {
                        name: "ExpressJS",
                        logo: "/express-js_logo.png",
                        className: "dark:invert",
                    },
                ],
            },
            {
                title: "Tests",
                items: [
                    {
                        name: "Jest",
                        logo: "/jest_logo.svg",
                        className: "dark:invert",
                    },
                ],
            },
        ],
    },
    {
        name: "Movies",
        logo: "/logo_movies.png",
        logoClassName: "dark:invert",
        href: "https://movies.sophiahmamouche.com",
        screenshot: "/movies-screenshot.png",
        description: "Projet backend de gestion de cinéma",
        features: [
            "Authentification User",
            "Site de réservation de séances de cinéma, annulation de réservations",
            "Filtre date, genre et nom du film",
            "Gestion du cinéma en role admin : Ajout de films, séances et salles de visionnage.",
        ],
        techGroups: [
            {
                items: [
                    { name: "Nextjs", logo: "/next-js.svg" },
                    { name: "Hébergement Vercel", logo: "/vercel_logo.svg" },
                    { name: "ORM Prisma", logo: "/prisma_logo.svg" },
                    { name: "Context Zustand", logo: "/zustand_logo.png" },
                    { name: "Typescript", logo: "/typescript_logo.png" },
                    {
                        name: "Base de données PostgreSQL",
                        logo: "/postgresql_logo.png",
                    },
                    {
                        name: "Connexion Next-auth",
                        logo: "/next_auth_logo.png",
                    },
                    { name: "Storage Firebase", logo: "/firebase_logo.png" },
                    {
                        name: "Animation GSAP",
                        logo: "/gsap_logo.jpg",
                        className: "rounded-md",
                    },
                ],
            },
        ],
    },
    {
        name: "Minimalistic",
        logo: "/minimalistic_logo.svg",
        href: "https://minimalistic-pegasus-agency.netlify.app/",
        screenshot: "/minimalistic-screenshot.png",
        description: "Projet fin de bachelor",
        features: [
            "Authentification User",
            "Site de mentoring, accès dashboard avec les cours et la progression",
            "Questionnaire pour trouver son mentor",
            "Page vitrine",
        ],
        techGroups: [
            {
                items: [
                    { name: "Vuejs", logo: "/vuejs_logo.png" },
                    { name: "Vuetify", logo: "/vuetify_logo.svg" },
                    { name: "Hébergement Netlify", logo: "/netlify_logo.png" },
                    {
                        name: "Database / Storage / Authentication Firebase",
                        logo: "/firebase_logo.png",
                    },
                ],
            },
        ],
    },
];

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// Fades + slides in once. `once` matters: without it elements fade back out
// while you scroll, which is what made content flicker or stay invisible.
function Reveal({
    children,
    className,
    delay = 0,
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay }}
            className={className}>
            {children}
        </motion.div>
    );
}

function SectionHeading({
    id,
    eyebrow,
    title,
}: {
    id: string;
    eyebrow: string;
    title: string;
}) {
    return (
        <Reveal className="flex flex-col gap-3">
            <p className="eyebrow">{eyebrow}</p>
            <h2
                id={id}
                className="scroll-mt-28 text-4xl font-medium tracking-tight sm:text-5xl">
                {title}
            </h2>
        </Reveal>
    );
}

function Chip({ children }: { children: React.ReactNode }) {
    return (
        <span className="rounded-full border border-primary/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-primary/80">
            {children}
        </span>
    );
}

function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="flex flex-col gap-2 text-sm leading-relaxed text-primary/75">
            {items.map((item) => (
                <li key={item} className="!items-start gap-3">
                    <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

/* -------------------------------------------------------------------------- */
/*                                  Timeline                                  */
/* -------------------------------------------------------------------------- */

function Timeline() {
    const ref = useRef<HTMLOListElement>(null);
    // The accent line fills as the timeline scrolls past the middle of the screen
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 65%", "end 65%"],
    });
    const progress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 24,
        restDelta: 0.001,
    });

    return (
        <ol ref={ref} className="relative flex flex-col gap-14 sm:gap-20">
            {/* Rail: 1px track + accent fill that follows the scroll */}
            <div
                aria-hidden="true"
                className="absolute bottom-2 left-[5px] top-2 w-px bg-primary/15 sm:left-[185px]">
                <motion.div
                    style={{ scaleY: progress }}
                    className="h-full w-full origin-top bg-accent shadow-[0_0_12px_1px] shadow-accent"
                />
            </div>

            {EXPERIENCES.map((experience) => (
                <li
                    key={experience.company}
                    className="relative grid !items-start gap-x-12 gap-y-3 pl-8 sm:grid-cols-[140px_1fr] sm:pl-0">
                    {/* Dot on the rail */}
                    <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0.4, opacity: 0.3 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "0px 0px -35% 0px" }}
                        transition={{ duration: 0.6, ease: EASE_OUT }}
                        className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-accent bg-background shadow-[0_0_0_4px] shadow-background sm:left-[180px]"
                    />

                    {/* Dates */}
                    <Reveal className="sm:sticky sm:top-28 sm:text-right">
                        <p className="font-mono text-sm tabular-nums tracking-tight text-primary">
                            {experience.years}
                        </p>
                        <p className="mt-1 text-xs capitalize text-primary/50">
                            {experience.period}
                        </p>
                    </Reveal>

                    {/* Card */}
                    <Reveal
                        delay={0.08}
                        className="glass flex flex-col gap-5 p-5 sm:ml-12 sm:p-6">
                        <div className="flex items-center gap-3">
                            <Image
                                src={experience.logo}
                                alt=""
                                width={40}
                                height={40}
                                className={`h-10 w-10 rounded-lg object-cover ${
                                    experience.logoClassName ?? ""
                                }`}
                            />
                            <h3 className="text-xl font-medium tracking-tight">
                                {experience.company}
                            </h3>
                        </div>
                        <p className="text-sm leading-relaxed text-primary/75 sm:text-base">
                            {experience.role}
                        </p>
                        <div className="flex flex-col gap-2.5">
                            <p className="eyebrow">Stack</p>
                            <div className="flex flex-wrap gap-1.5">
                                {experience.stack.map((tech) => (
                                    <Chip key={tech}>{tech}</Chip>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-2.5">
                            <p className="eyebrow">Missions</p>
                            <BulletList items={experience.missions} />
                        </div>
                    </Reveal>
                </li>
            ))}
        </ol>
    );
}

/* -------------------------------------------------------------------------- */
/*                                    Page                                    */
/* -------------------------------------------------------------------------- */

export default function Journey() {
    return (
        <>
            <main className="mx-auto flex w-full max-w-5xl flex-col gap-28 px-6 pb-24 pt-32 sm:gap-36 sm:px-10">
                {/* ---------- Skills ---------- */}
                <section className="flex flex-col gap-10">
                    <SectionHeading id="skills" eyebrow="01" title="Skills" />
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {SKILLS.map((group, index) => (
                            <Reveal
                                key={group.title}
                                delay={(index % 3) * 0.06}
                                className="glass flex flex-col gap-3 p-5">
                                <h3 className="eyebrow">{group.title}</h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {group.skills.map((skill) => (
                                        <Chip key={skill}>{skill}</Chip>
                                    ))}
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* ---------- Timeline ---------- */}
                <section className="flex flex-col gap-12">
                    <SectionHeading id="journey" eyebrow="02" title="Journey" />
                    <Timeline />
                </section>

                {/* ---------- Projects ---------- */}
                <section className="flex flex-col gap-12">
                    <SectionHeading
                        id="projects"
                        eyebrow="03"
                        title="Projects"
                    />
                    <div className="flex flex-col gap-10">
                        {PROJECTS.map((project) => (
                            <Reveal
                                key={project.name}
                                className="glass grid gap-8 p-5 sm:p-8 lg:grid-cols-[3fr_2fr]">
                                <div className="flex flex-col gap-5">
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src={project.logo}
                                                alt=""
                                                width={80}
                                                height={80}
                                                className={`h-8 w-8 object-contain ${
                                                    project.logoClassName ?? ""
                                                }`}
                                            />
                                            <h3 className="text-2xl font-medium tracking-tight">
                                                {project.name}
                                            </h3>
                                        </div>
                                        <a
                                            href={project.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-primary/60 transition-colors duration-300 hover:text-primary">
                                            Visit
                                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                        </a>
                                    </div>
                                    <a
                                        href={project.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block overflow-hidden rounded-xl border border-primary/10">
                                        <Image
                                            src={project.screenshot}
                                            alt={`${project.name} screenshot`}
                                            width={1080}
                                            height={1080}
                                            className="w-full transition-transform duration-700 ease-out hover:scale-[1.03]"
                                        />
                                    </a>
                                    <p className="text-sm font-medium leading-relaxed sm:text-base">
                                        {project.description}
                                    </p>
                                    <BulletList items={project.features} />
                                </div>

                                <div className="flex flex-col gap-6 lg:border-l lg:border-primary/10 lg:pl-8">
                                    {project.techGroups.map((group) => (
                                        <div
                                            key={group.title ?? "stack"}
                                            className="flex flex-col gap-3">
                                            <p className="eyebrow">
                                                {group.title ?? "Stack"}
                                            </p>
                                            <ul className="flex flex-col gap-2.5 text-sm">
                                                {group.items.map((tech) => (
                                                    <li
                                                        key={tech.name}
                                                        className="gap-3">
                                                        <Image
                                                            src={tech.logo}
                                                            alt=""
                                                            width={80}
                                                            height={80}
                                                            className={`h-5 w-5 shrink-0 object-contain ${
                                                                tech.className ??
                                                                ""
                                                            }`}
                                                        />
                                                        {tech.name}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>
            </main>
            <Footer></Footer>
        </>
    );
}
