"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
    Environment,
    Lightformer,
    ScrollControls,
    useScroll,
} from "@react-three/drei";
import * as THREE from "three";

import { Overlay } from "@/components/Overlay";
import {
    AdditiveActionName,
    BaseActionName,
    Character,
} from "@/components/Gltf/Character";

import { useTheme } from "next-themes";

import gsap from "gsap";

import { easing } from "maath";
import { useSystemStore } from "./store/useSystemStore";

type ExtendedScroll = ReturnType<typeof useScroll> & {
    scroll: {
        current: number;
        onChange: (el: () => void) => void;
    }; // Replace `any` with the correct type if known
};

// Reused every frame: allocating colours / vectors inside useFrame creates
// garbage-collection pauses that show up as animation stutter.
const AMBIENT_COLORS = {
    dark: new THREE.Color("#ff8fd0"),
    light: new THREE.Color("#ffe7b0"),
    wireframe: new THREE.Color("pink"),
};

// What the character does in each section (index = section number).
// "none" for the face means her neutral expression.
const SECTION_ACTIONS: {
    base: BaseActionName;
    face: AdditiveActionName | "none";
}[] = [
    { base: "greeting", face: "smile" }, // Home
    { base: "idle", face: "prettyNice" }, // Journey (close-up: face only)
    { base: "walking", face: "angryFace" }, // Projects (Giselle)
    { base: "idle", face: "smile" }, // Playground: the visitor picks
    { base: "thankful", face: "smile" }, // Contact (close-up)
];

export default function Home() {
    const [animation, setAnimation] = useState(false);
    const { section, setSection } = useSystemStore((state) => state);

    return (
        <div className="h-full w-[100vw] relative overflow-hidden">
            <Canvas
                className="z-1"
                shadows
                dpr={[1, 2]}
                camera={{
                    position: [0, 0, 10],
                    fov: 120,
                    zoom: 5,
                }}
                gl={{
                    localClippingEnabled: true,
                    antialias: true,
                    powerPreference: "high-performance",
                    // Neutral keeps skin and fabric colours true (ACES washes
                    // them out and shifts them towards grey)
                    toneMapping: THREE.NeutralToneMapping,
                    toneMappingExposure: 1.05,
                }}>
                <StudioEnvironment />
                <CameraMouvment animation={animation} section={section} />
                <ScrollControls pages={5} damping={0.2}>
                    <ScrollManager
                        section={section}
                        onSectionChange={setSection}
                    />
                    <ScrollAnimation
                        animation={animation}
                        setAnimation={setAnimation}
                        section={section}
                        setSection={setSection}></ScrollAnimation>
                </ScrollControls>
            </Canvas>
        </div>
    );
}

const ScrollAnimation = ({
    animation,
    setAnimation,
    section,
    setSection,
}: {
    animation: boolean;
    setAnimation: React.Dispatch<React.SetStateAction<boolean>>;
    section: number;
    setSection: (section: number) => void;
}) => {
    const ambientLightRef = useRef(new THREE.AmbientLight());
    const { resolvedTheme: theme } = useTheme();
    const [currentBaseAction, setCurrentBaseAction] = useState<
        BaseActionName | "none"
    >("idle");
    const [currentAdditiveAction, setCurrentAdditiveAction] = useState<
        AdditiveActionName | "none"
    >("none");
    const currentRefAction = useRef("idle");
    const currentRefAdditiveAction = useRef("none");

    // Switch the character's animation when the section changes. Skipped in
    // wireframe mode, where the animations are faded out on purpose.
    useEffect(() => {
        if (animation) return;
        const actions = SECTION_ACTIONS[section] ?? SECTION_ACTIONS[0];
        setCurrentBaseAction(actions.base);
        setCurrentAdditiveAction(actions.face);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [section]);
    //const particlesGeometry = new THREE.PlaneGeometry(20, 10, 64, 32);
    const particleTexture = useMemo(() => {
        const textureLoader = new THREE.TextureLoader();
        return textureLoader.load("/textures/particles/2.png");
    }, []);
    const mouseRef = useRef({ x: 0, y: 0 });
    const { scroll } = useScroll() as ExtendedScroll;
    const lastScroll = useRef(0);
    const lerpFactor = 0.05;
    const pointsRef = useRef(new THREE.Points());
    const uniforms = useRef({
        uMouse: { value: new THREE.Vector2(0.5, 0.5) }, // Position initiale de la souris en UV
        uTexture: { value: particleTexture },
        uColor: { value: new THREE.Color("#fffadb") },
        uScroll: { value: 0 },
    }).current;

    useEffect(() => {
        const updateMouse = (event: MouseEvent) => {
            const x = event.clientX / window.innerWidth;
            const y = 1 - event.clientY / window.innerHeight;
            mouseRef.current = { x, y };
            uniforms.uMouse.value.set(x, y);
        };
        window.addEventListener("mousemove", updateMouse);
        return () => {
            window.removeEventListener("mousemove", updateMouse);
        };
    }, [uniforms.uMouse]);

    useFrame((_, delta) => {
        uniforms.uScroll.value =
            Math.abs(scroll.current - lastScroll.current) * 30;
        lastScroll.current = scroll.current;

        if (pointsRef.current) {
            // Appliquer une rotation inverse à la caméra
            pointsRef.current.rotation.y = THREE.MathUtils.lerp(
                pointsRef.current.rotation.y,
                -mouseRef.current.y * 0.1,
                lerpFactor
            );
            pointsRef.current.rotation.x = THREE.MathUtils.lerp(
                pointsRef.current.rotation.x,
                mouseRef.current.x * 0.1,
                lerpFactor
            );
        }
        if (ambientLightRef.current) {
            const target = animation
                ? AMBIENT_COLORS.wireframe
                : theme === "light"
                ? AMBIENT_COLORS.light
                : AMBIENT_COLORS.dark;
            easing.dampC(ambientLightRef.current.color, target, 0.6, delta);
        }
    });

    // const particlesMaterial = useMemo(() => {
    //     return new THREE.ShaderMaterial({
    //         uniforms,
    //         vertexShader: `
    //             varying vec2 vUv;
    //             uniform vec2 uMouse;
    //             uniform float uScroll;

    //             void main() {
    //                 vUv = uv;
    //                 vec3 newPosition = position;
    //                 vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    //                 float dist = distance(uv, uMouse);

    //                 float size = mix(0.1, 20.0, smoothstep(0.2, 0.0, dist));

    //                 gl_PointSize = mix(1.0, 5.0, uScroll);
    //                 gl_PointSize *= size;
    //                 // gl_PointSize *= (1.0 / -mvPosition.z);
    //                 gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    //             }
    //         `,
    //         fragmentShader: `
    //             precision mediump float;
    //             uniform sampler2D uTexture;
    //             uniform vec3 uColor;

    //             void main() {
    //                 vec4 texColor = texture2D(uTexture, gl_PointCoord);
    //                 float brightness = dot(texColor.rgb, vec3(0.299, 0.587, 0.114));
    //                 if (brightness < 0.1) discard;
    //                 gl_FragColor = vec4(texColor.rgb * uColor, texColor.a);
    //             }
    //         `,
    //         transparent: true,
    //         depthWrite: false,
    //         blending: THREE.NormalBlending,
    //     });
    // }, [uniforms]);

    return (
        <>
            {/* <Stats /> */}
            {/* Key: warm, from the front-right and above, so the face has volume */}
            <directionalLight
                position={[4, 5, 7]}
                intensity={3.1}
                color={"#fff0e0"}></directionalLight>
            {/* Fill: soft sky / ground bounce that keeps the skin tone natural */}
            <hemisphereLight
                args={["#fff4ec", "#4a3350", 0.85]}></hemisphereLight>
            {/* Rims: coloured back lights that draw a pink and a violet edge */}
            <directionalLight
                position={[-6, 2.5, -5]}
                intensity={4}
                color={"#ff3d9a"}></directionalLight>
            <directionalLight
                position={[7, 1.5, -3.5]}
                intensity={8}
                color={"#6f7dff"}></directionalLight>
            {/* Subtle theme tint (also turns pink in wireframe mode) */}
            <ambientLight
                ref={ambientLightRef}
                intensity={0.25}
                color={AMBIENT_COLORS.dark}></ambientLight>
            <Character
                scale={0.8}
                section={section}
                currentBaseAction={currentBaseAction}
                setCurrentBaseAction={setCurrentBaseAction}
                currentRefAction={currentRefAction}
                currentAdditiveAction={currentAdditiveAction}
                setCurrentAdditiveAction={setCurrentAdditiveAction}
                currentRefAdditiveAction={currentRefAdditiveAction}
                theme={theme}
                animation={animation}
                setAnimation={setAnimation}
                name={"normale"}
                isWireframe={false}></Character>
            <Character
                section={section}
                currentBaseAction={currentBaseAction}
                setCurrentBaseAction={setCurrentBaseAction}
                currentRefAction={currentRefAction}
                currentAdditiveAction={currentAdditiveAction}
                setCurrentAdditiveAction={setCurrentAdditiveAction}
                currentRefAdditiveAction={currentRefAdditiveAction}
                scale={0.8}
                theme={theme}
                animation={animation}
                setAnimation={setAnimation}
                isWireframe
                name={"wireframe"}></Character>
            {/*<points
                ref={pointsRef}
                geometry={particlesGeometry}
                position={[0, 0, -3]}
                material={particlesMaterial}
            />*/}
            <Overlay
                animation={animation}
                section={section}
                setSection={setSection}
                currentBaseAction={currentBaseAction}
                setCurrentBaseAction={setCurrentBaseAction}
                currentAdditiveAction={currentAdditiveAction}
                setCurrentAdditiveAction={setCurrentAdditiveAction}
                setAnimation={setAnimation}
            />
        </>
    );
};

// Image-based lighting built from a few coloured panels instead of an HDRI
// file: it is what the gold earrings and the fabric sheen reflect.
const StudioEnvironment = () => (
    <Environment resolution={256} frames={1} environmentIntensity={0.7}>
        <Lightformer
            form="rect"
            color="#fff3e6"
            intensity={2.2}
            position={[2, 5, 6]}
            scale={[10, 5, 1]}
            target={[0, 0, 0]}
        />
        <Lightformer
            form="rect"
            color="#ff4fa3"
            intensity={4}
            position={[-7, 1, -1]}
            scale={[3, 9, 1]}
            target={[0, 0, 0]}
        />
        <Lightformer
            form="rect"
            color="#6f7dff"
            intensity={6}
            position={[7, 0, -2]}
            scale={[3, 9, 1]}
            target={[0, 0, 0]}
        />
        <Lightformer
            form="circle"
            color="#ffb27a"
            intensity={1.5}
            position={[0, -5, 2]}
            scale={7}
            target={[0, 0, 0]}
        />
    </Environment>
);

const CameraMouvment = ({
    section,
}: {
    animation: boolean;
    section: number;
}) => {
    const { camera } = useThree();
    const targetPosition = useMemo(() => new THREE.Vector3(0, 0, 10), []);
    const targetRotation = useMemo(() => 0, []);

    useFrame((_, delta) => {
        if (section !== 4) {
            easing.damp3(camera.position, targetPosition, 0.5, delta);
            easing.dampAngle(camera.rotation, "y", targetRotation, 0.5, delta);
            easing.dampAngle(camera.rotation, "x", targetRotation, 0.5, delta);
            easing.dampAngle(camera.rotation, "z", targetRotation, 0.5, delta);
        }
    });
    return null;
};

const ScrollManager = (props: {
    section: number;
    onSectionChange: (section: number) => void;
}) => {
    const { scroll, fill, el, pages } = useScroll() as ExtendedScroll;
    const lastScroll = useRef(0);
    const isAnimation = useRef(false);
    const { section, onSectionChange } = props;

    fill.classList.add("top-0");
    fill.classList.add("absolute");

    useEffect(() => {
        gsap.to(el, {
            duration: 1.1,
            ease: "power2.inOut",
            overwrite: true,
            scrollTop: section * el.clientHeight,
            onStart: () => {
                isAnimation.current = true;
            },
            onComplete: () => {
                setTimeout(() => {
                    isAnimation.current = false;
                }, 150);
            },
        });
    }, [section, el]);

    useFrame(() => {
        if (isAnimation.current) {
            lastScroll.current = scroll.current;
            return;
        }
        const curSection = Math.floor(scroll.current * pages);

        if (scroll.current > lastScroll.current) {
            switch (curSection) {
                case 0:
                    return onSectionChange(1);
                case 1:
                    return onSectionChange(2);
                case 2:
                    return onSectionChange(3);
                case 3:
                    return onSectionChange(4);
            }
        }
        if (scroll.current < lastScroll.current && curSection === 0) {
            onSectionChange(0);
        }
        lastScroll.current = scroll.current;
    });
    return null;
};
