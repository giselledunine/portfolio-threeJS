import { Scroll, useScroll } from "@react-three/drei";
import gsap from "gsap";
import { useTheme } from "next-themes";
import NameIcon from "./Icons/NameIcon";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { motion, type Variants } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowUpRight } from "lucide-react";
import { AdditiveActionName, BaseActionName } from "./Gltf/Character";
import { useEffect, useState } from "react";
import ParcoursIcon from "./Icons/ParcoursIcon";
import GiselleIcon from "./Icons/GiselleIcon";
import {
    Idle,
    Walking,
    Jogging,
    Breakdance,
    Angry,
    Excited,
    Thankful,
    Greeting,
    AngrySimpleFace,
    JudgmentalSimpleFace,
    RegularSimpleFace,
    SadSimpleFace,
    ScaredSimpleFace,
    SmileSimpleFace,
    SurprisedSimpleFace,
} from "@/components/Icons";
import Link from "next/link";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

gsap.registerPlugin(ScrollToPlugin);

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// Each section fades + slides in, its children following one after another.
const revealContainer: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const revealItem: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: EASE_OUT },
    },
};

function Reveal({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.3 }}
            className={className}>
            {children}
        </motion.div>
    );
}

function Item({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <motion.div variants={revealItem} className={className}>
            {children}
        </motion.div>
    );
}

const SKILLS = [
    { name: "Javascript", target: 80 },
    { name: "ReactJS", target: 80 },
    { name: "VueJs", target: 70 },
    { name: "NextJs", target: 80 },
    { name: "ThreeJs / Fiber", target: 50 },
    { name: "Blender", target: 70 },
    { name: "Figma", target: 80 },
    { name: "GSAP", target: 60 },
    { name: "Python", target: 50 },
    { name: "PHP", target: 75 },
    { name: "API Rest", target: 80 },
    { name: "MongoDB", target: 80 },
    { name: "AWS", target: 60 },
];

const SOCIALS = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/sophia-hmamouche/" },
    { name: "GitHub", href: "https://github.com/giselledunine" },
    { name: "Dribbble", href: "https://dribbble.com/Giselledunine" },
    { name: "Behance", href: "https://www.behance.net/sophiahmamouche" },
    { name: "ArtStation", href: "https://giselledunine.artstation.com/" },
];

const PROCESS_IMAGES = [
    "bg-[url(/process1.png)]",
    "bg-[url(/giselle-character.png)]",
    "bg-[url(/process3.png)] bg-center",
];

export function Overlay({
    animation,
    setAnimation,
    section,
    setSection,
    currentBaseAction,
    setCurrentBaseAction,
    currentAdditiveAction,
    setCurrentAdditiveAction,
}: {
    animation: boolean;
    setAnimation: React.Dispatch<React.SetStateAction<boolean>>;
    section: number;
    setSection: (section: number) => void;
    currentBaseAction: BaseActionName | "none";
    setCurrentBaseAction: React.Dispatch<
        React.SetStateAction<BaseActionName | "none">
    >;
    currentAdditiveAction: AdditiveActionName | "none";
    setCurrentAdditiveAction: React.Dispatch<
        React.SetStateAction<AdditiveActionName | "none">
    >;
}) {
    const { resolvedTheme: theme } = useTheme();
    const scroll = useScroll();
    const baseActionsName = [
        { name: "idle", icon: Idle },
        { name: "walking", icon: Walking },
        { name: "greeting", icon: Greeting },
        { name: "breakdance", icon: Breakdance },
        { name: "angry", icon: Angry },
        { name: "excited", icon: Excited },
        { name: "jogging", icon: Jogging },
        { name: "thankful", icon: Thankful },
    ];
    const additiveActionsName = [
        { name: "regular", icon: RegularSimpleFace },
        { name: "smile", icon: SmileSimpleFace },
        { name: "judgmental", icon: JudgmentalSimpleFace },
        { name: "surprised", icon: SurprisedSimpleFace },
        { name: "sad", icon: SadSimpleFace },
        { name: "scared", icon: ScaredSimpleFace },
        { name: "angryFace", icon: AngrySimpleFace },
    ];

    const scrollToSection = () => {
        gsap.to(scroll.el, {
            duration: 1,
            scrollTo: scroll.el.clientHeight,
            ease: "power1.inOut",
        });
    };

    const strokeColor = theme === "light" ? "#000" : "#FFFADE";
    const [animationWithTimeout, setAnimationWithTimeout] = useState(false);
    // Skill bars fill once, the first time the Journey section is reached.
    // The fill itself is a CSS transform transition: no per-frame React renders.
    const [skillsVisible, setSkillsVisible] = useState(false);

    useEffect(() => {
        if (animation) {
            setAnimationWithTimeout(true);
        } else {
            const timeout = setTimeout(
                () => setAnimationWithTimeout(false),
                1800
            );
            return () => clearTimeout(timeout);
        }
    }, [animation]);

    useEffect(() => {
        if (section === 1) setSkillsVisible(true);
    }, [section]);

    return (
        <Scroll html style={{ height: "calc(100%*5)" }}>
            <div className="grid h-full grid-rows-5">
                {/* ---------- 0 · Home ---------- */}
                <section
                    id="accueil"
                    className="relative flex items-end justify-center md:items-center md:justify-end">
                    <Reveal className="flex w-full flex-col gap-6 p-8 md:w-[58%] md:pr-[7vw] lg:gap-8">
                        <Item>
                            <p className="eyebrow flex items-center gap-3">
                                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_2px] shadow-accent" />
                                Creative Web Developer
                            </p>
                        </Item>
                        <Item>
                            <NameIcon color={strokeColor} />
                        </Item>
                        <Item>
                            <p className="max-w-md text-base leading-relaxed text-primary/70 lg:text-lg">
                                Welcome to my portfolio. Everything you need to
                                know about my journey and my projects is right
                                here.
                            </p>
                        </Item>
                        <Item className="flex flex-wrap gap-3">
                            <Link href={"/projects"}>
                                <Button>
                                    View projects
                                    <ArrowUpRight />
                                </Button>
                            </Link>
                            <Button
                                variant={"outline"}
                                onClick={() => setSection(4)}>
                                Get in touch
                            </Button>
                        </Item>
                    </Reveal>
                    <button
                        type="button"
                        aria-label="Scroll to the next section"
                        onClick={scrollToSection}
                        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
                        <span className="eyebrow">Scroll</span>
                        <span className="scroll-hint" />
                    </button>
                </section>

                {/* ---------- 1 · Journey ---------- */}
                <section
                    id="parcours"
                    className="flex flex-col items-start justify-start gap-6 md:justify-center md:p-4 lg:p-[100px]">
                    <Reveal className="mt-8 flex flex-col gap-6 p-8 sm:mt-0 md:w-[55%] md:p-0 lg:w-[50%] lg:gap-10">
                        <Item>
                            <p className="eyebrow">01 · Journey</p>
                        </Item>
                        <Item className="max-w-md">
                            <ParcoursIcon width="100%" color={strokeColor} />
                        </Item>
                        <Item>
                            <p className="text-sm leading-relaxed text-primary/70 lg:text-base">
                                I come from a fullstack web developer
                                background. I graduated with a Tech Lead Master
                                in Paris in 2023, after 3 years of internship in
                                two different companies as a fullstack
                                Javascript web developer.
                            </p>
                        </Item>
                        <Item className="glass grid grid-flow-col grid-cols-3 grid-rows-[repeat(5,auto)] gap-x-6 gap-y-4 p-5">
                            {SKILLS.map((skill, index) => (
                                <div
                                    key={skill.name}
                                    className="flex h-fit flex-col gap-2">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary/80 lg:text-xs">
                                        {skill.name}
                                    </p>
                                    <div className="h-[3px] w-full overflow-hidden rounded-full bg-primary/15">
                                        <div
                                            className="h-full w-full origin-left rounded-full bg-primary transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                                            style={{
                                                transform: `scaleX(${
                                                    skillsVisible
                                                        ? skill.target / 100
                                                        : 0
                                                })`,
                                                transitionDelay: `${
                                                    400 + index * 70
                                                }ms`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </Item>
                        <Item>
                            <Link href={"/journey"}>
                                <Button variant={"outline"}>
                                    See my full journey
                                    <ArrowUpRight />
                                </Button>
                            </Link>
                        </Item>
                    </Reveal>
                </section>

                {/* ---------- 2 · Giselle ---------- */}
                <section
                    id="model"
                    className="flex items-end justify-end p-8 sm:mb-0 md:items-center md:p-[50px] lg:p-[100px]">
                    <Reveal className="flex flex-col justify-start gap-6 md:w-[50%] lg:gap-8">
                        <Item>
                            <p className="eyebrow">02 · Projects</p>
                        </Item>
                        <Item className="max-w-sm">
                            <GiselleIcon width="100%" color={strokeColor} />
                        </Item>
                        <Item>
                            <p className="text-sm leading-relaxed text-primary/70 lg:text-base">
                                Giselle is the first 3D character I made. She
                                was created in Blender and is inspired by me and
                                my graphic style.
                            </p>
                        </Item>
                        <Item>
                            <dl className="grid grid-cols-3 gap-4 border-y border-primary/10 py-4 text-sm">
                                <div>
                                    <dt className="eyebrow mb-1">Tools</dt>
                                    <dd>Blender</dd>
                                </div>
                                <div>
                                    <dt className="eyebrow mb-1">Rigging</dt>
                                    <dd>Mixamo / Blender Addon</dd>
                                </div>
                                <div>
                                    <dt className="eyebrow mb-1">Texture</dt>
                                    <dd>Adobe Substance 3D</dd>
                                </div>
                            </dl>
                        </Item>
                        <Item className="grid h-[100px] grid-cols-3 gap-4">
                            {PROCESS_IMAGES.map((image) => (
                                <div
                                    key={image}
                                    className="overflow-hidden rounded-xl border border-primary/15">
                                    <div
                                        className={`h-full w-full bg-primary bg-cover transition-transform duration-700 ease-out hover:scale-110 ${image}`}
                                    />
                                </div>
                            ))}
                        </Item>
                        <Item>
                            <Link href={"/projects"}>
                                <Button variant={"outline"}>
                                    See more projects
                                    <ArrowUpRight />
                                </Button>
                            </Link>
                        </Item>
                    </Reveal>
                </section>

                {/* ---------- 3 · Playground ---------- */}
                <section
                    id="playground"
                    className="flex items-start p-8 sm:mb-0 md:items-center lg:p-[100px]">
                    <div className="grid h-full w-full grid-cols-1 grid-rows-[38%_24%_38%] md:h-fit md:grid-cols-[1fr_2fr] md:grid-rows-none">
                        <Reveal className="flex flex-col gap-4">
                            <Item>
                                <p className="eyebrow">03 · Playground</p>
                            </Item>
                            <Item>
                                <Button
                                    className="w-fit"
                                    variant={animation ? "default" : "outline"}
                                    disabled={currentBaseAction !== "idle"}
                                    onClick={() =>
                                        setAnimation((prev) => !prev)
                                    }>
                                    Wireframe
                                </Button>
                            </Item>
                            <Item className="glass flex flex-col gap-3 p-3 md:p-4">
                                <h2 className="eyebrow">Animations</h2>
                                <div className="flex flex-wrap justify-start gap-2">
                                    {baseActionsName.map((el) => (
                                        <Button
                                            size={"icon"}
                                            key={el.name}
                                            className="sm:px-3 md:w-fit"
                                            disabled={animationWithTimeout}
                                            variant={
                                                currentBaseAction === el.name
                                                    ? "default"
                                                    : "outline"
                                            }
                                            onClick={() =>
                                                setCurrentBaseAction(
                                                    el.name as BaseActionName
                                                )
                                            }>
                                            <el.icon></el.icon>
                                            <span className="hidden md:inline">
                                                {el.name}
                                            </span>
                                        </Button>
                                    ))}
                                </div>
                            </Item>
                            <Item className="glass flex flex-col gap-3 p-3 md:p-4">
                                <h2 className="eyebrow">Faces</h2>
                                <div className="flex flex-wrap justify-start gap-2">
                                    {additiveActionsName.map((el) => (
                                        <Button
                                            size={"icon"}
                                            key={el.name}
                                            className="sm:px-3 md:w-fit"
                                            disabled={animationWithTimeout}
                                            variant={
                                                currentAdditiveAction ===
                                                el.name
                                                    ? "default"
                                                    : "outline"
                                            }
                                            onClick={() =>
                                                setCurrentAdditiveAction(
                                                    el.name as AdditiveActionName
                                                )
                                            }>
                                            <el.icon></el.icon>
                                            <span className="hidden md:inline">
                                                {el.name == "angryFace"
                                                    ? "Angry"
                                                    : el.name}
                                            </span>
                                        </Button>
                                    ))}
                                </div>
                            </Item>
                        </Reveal>
                        <div></div>
                    </div>
                </section>

                {/* ---------- 4 · Contact ---------- */}
                <section
                    id="socials"
                    className="flex p-8 md:items-center lg:p-[100px]">
                    <Reveal className="flex w-full flex-col gap-6 md:w-[50%]">
                        <Item>
                            <p className="eyebrow">04 · Contact</p>
                        </Item>
                        <Item>
                            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
                                Let&apos;s work together
                            </h2>
                        </Item>
                        <Item className="glass flex flex-col gap-4 p-5">
                            <label className="flex flex-col gap-1.5">
                                <span className="eyebrow">Email</span>
                                <Input
                                    type="email"
                                    placeholder="example@mail.com"></Input>
                            </label>
                            <label className="flex flex-col gap-1.5">
                                <span className="eyebrow">Subject</span>
                                <Input placeholder="Project request"></Input>
                            </label>
                            <label className="flex flex-col gap-1.5">
                                <span className="eyebrow">Message</span>
                                <Textarea
                                    rows={4}
                                    placeholder="Tell me about your project..."></Textarea>
                            </label>
                            <Button className="w-fit">
                                Send message
                                <ArrowUpRight />
                            </Button>
                        </Item>
                        <Item className="flex flex-wrap gap-x-6 gap-y-2">
                            {SOCIALS.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-primary/60 transition-colors duration-300 hover:text-primary">
                                    {social.name}
                                    <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </a>
                            ))}
                        </Item>
                    </Reveal>
                </section>
            </div>
        </Scroll>
    );
}
