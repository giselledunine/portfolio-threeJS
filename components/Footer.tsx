import Image from "next/image";

export default function Footer() {
    return (
        <footer className="p-8 flex sm:gap-6 flex-wrap items-center justify-between w-full">
            <Image
                src={"/portfolio-profil.svg"}
                className=" w-[60px] sm:w-[120px] dark:invert"
                alt="next.js"
                width={80}
                height={80}
                priority
            />
            <div className="flex flex-col gap-2 sm:gap-4">
                <div className="flex gap-4 w-full justify-end">
                    <a
                        href="https://www.behance.net/sophiahmamouche"
                        target="blank">
                        <Image
                            src={"/behance.png"}
                            className="w-[30px] sm:w-[40px] dark:invert"
                            alt="next.js"
                            width={80}
                            height={80}
                            priority
                        />
                    </a>
                    <a href="https://dribbble.com/Giselledunine" target="blank">
                        <Image
                            src={"/dribbble-icon.svg"}
                            className="w-[30px] sm:w-[40px]"
                            alt="dribbble"
                            width={80}
                            height={80}
                            priority
                        />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/sophia-hmamouche/"
                        target="blank">
                        <Image
                            src={"/linkedin.svg"}
                            className="w-[30px] sm:w-[40px] dark:invert"
                            alt="linkedin"
                            width={80}
                            height={80}
                            priority
                        />
                    </a>
                    <a
                        href="https://www.malt.fr/profile/sophiahmamouche?overview"
                        target="blank">
                        <Image
                            src={"/malt.png"}
                            className="w-[30px] sm:w-[40px] rounded-lg"
                            alt="malt"
                            width={80}
                            height={80}
                            priority
                        />
                    </a>
                </div>
                <div>
                    <a
                        href="mailto:sophia.hmamouche@outlook.com"
                        className="text-xs">
                        sophia.hmamouche@outlook.com
                    </a>
                </div>
            </div>
        </footer>
    );
}
