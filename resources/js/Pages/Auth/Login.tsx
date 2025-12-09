import React, { useEffect, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import LOGOUtmReversePutih2 from "../../assets/images/LOGO_UTM.png";

import MdiEyeOffIcon from "../../assets/images/not_visible_eye.png";
import MdiEyeIcon from "../../assets/images/visible_eye.png";
import blending1763453861375 from "../../assets/images/blending.png";

export default function Login(): JSX.Element {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Login submitted", { email, password });
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="relative w-[1440px] h-[1024px] bg-white">
            <aside
                className="absolute top-5 right-5 w-[704px] h-[984px] rounded-[29px] overflow-hidden bg-[linear-gradient(155deg,rgba(144,0,33,1)_0%,rgba(92,0,30,1)_100%)]"
                aria-label="Branding section"
            >
                <img
                    className="absolute top-0 left-0 w-[704px] h-[984px]"
                    alt=""
                    src={blending1763453861375}
                    role="presentation"
                />

                <div className="inline-flex flex-col items-start justify-center gap-2.5 p-2.5 absolute top-[701px] left-[33px]">
                    <div className="relative w-fit mt-[-1.00px] bg-[linear-gradient(360deg,rgba(255,255,255,1)_0%,rgba(92,0,30,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Archivo_Black-Regular',Helvetica] font-extrabold text-transparent text-[50px] text-center tracking-[1.50px] leading-[52px] whitespace-nowrap">
                        SISTEM
                    </div>

                    <div className="relative w-fit bg-[linear-gradient(360deg,rgba(255,255,255,1)_0%,rgba(187,149,161,1)_42%,rgba(92,0,30,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Archivo_Black-Regular',Helvetica] font-extrabold text-transparent text-[50px] text-center tracking-[1.50px] leading-[52px] whitespace-nowrap">
                        KEWANGAN
                    </div>

                    <div className="relative w-fit bg-[linear-gradient(360deg,rgba(255,255,255,1)_0%,rgba(92,0,30,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Archivo_Black-Regular',Helvetica] font-extrabold text-transparent text-[50px] text-center tracking-[1.50px] leading-[52px] whitespace-nowrap">
                        BERSEPADU
                    </div>
                </div>

                <img
                    className="absolute top-[35px] left-[497px] w-[154px] h-[50px] aspect-[3.08] object-cover"
                    alt="Logo UTM"
                    src={LOGOUtmReversePutih2}
                />
            </aside>

            <main className="flex flex-col w-[400px] items-center gap-[23px] absolute top-[calc(50.00%_-_206px)] left-[calc(50.00%_-_562px)]">
                <header className="inline-flex flex-col items-center justify-center p-2.5 relative flex-[0_0_auto]">
                    <h1 className="relative w-fit mt-[-1.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#333333] text-2xl text-center tracking-[0] leading-9 whitespace-nowrap">
                        Sistem Kewangan Bersepadu
                    </h1>

                    <p className="relative w-fit [font-family:'Arial-Regular',Helvetica] font-normal text-[#333333] text-base text-center tracking-[0] leading-9 whitespace-nowrap">
                        Log masuk ke akaun anda
                    </p>
                </header>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col items-start gap-2.5 relative self-stretch w-full flex-[0_0_auto]"
                >
                    <div className="flex flex-col h-[90px] items-start gap-4 relative self-stretch w-full">
                        <label
                            htmlFor="email"
                            className="relative self-stretch mt-[-1.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#333333] text-sm tracking-[0] leading-[normal]"
                        >
                            E-mel
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Masukkan e-mel atau ID anda"
                            required
                            autoComplete="email"
                            className="flex h-10 items-center justify-center gap-2.5 px-5 py-4 relative self-stretch w-full rounded-lg border border-solid border-[#d9d9d9] [font-family:'Arial-Regular',Helvetica] font-normal text-[#333333] text-sm tracking-[0] leading-[normal] placeholder:text-[#d9d9d9]"
                        />
                    </div>

                    <div className="flex flex-col h-[90px] items-start gap-4 relative self-stretch w-full">
                        <label
                            htmlFor="password"
                            className="relative self-stretch mt-[-1.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#333333] text-sm tracking-[0] leading-[normal]"
                        >
                            Kata Laluan
                        </label>

                        <div className="flex h-10 items-center justify-center gap-2.5 px-5 py-4 relative self-stretch w-full rounded-lg border border-solid border-[#d9d9d9]">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Masukkan kata laluan"
                                required
                                autoComplete="current-password"
                                className="relative flex-1 mt-[-5.00px] mb-[-3.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#333333] text-sm tracking-[0] leading-[normal] placeholder:text-[#d9d9d9]"
                            />

                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                aria-label={
                                    showPassword
                                        ? "Sembunyikan kata laluan"
                                        : "Tunjukkan kata laluan"
                                }
                                className="relative w-[18px] h-[18px] mt-[-5.00px] mb-[-5.00px] aspect-[1] cursor-pointer"
                            >
                                {showPassword ? (
                                    // Password IS showing (text type), display Eye Off icon
                                    <img
                                        src={MdiEyeOffIcon}
                                        alt="Sembunyikan Kata Laluan"
                                        className="!relative !w-[18px] !h-[18px] !aspect-[1]"
                                    />
                                ) : (
                                    // Password IS hidden (password type), display Eye On icon
                                    <img
                                        src={MdiEyeIcon}
                                        alt="Tunjukkan Kata Laluan"
                                        className="!relative !w-[18px] !h-[18px] !aspect-[1]"
                                    />
                                )}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2.5 px-2.5 py-0.5 relative self-stretch w-full flex-[0_0_auto] bg-[#900021] rounded-lg cursor-pointer hover:bg-[#820020] active:bg-[#730019] transition-colors"
                    >
                        <span className="relative w-fit mt-[-1.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-9 whitespace-nowrap">
                            Log Masuk
                        </span>
                    </button>
                </form>

                <a
                    href="#"
                    className="relative w-fit [font-family:'Arial-Regular',Helvetica] font-normal text-[#900021] text-sm tracking-[0] leading-5 whitespace-nowrap hover:underline focus:underline"
                >
                    Lupa Kata Laluan?
                </a>
            </main>

            <footer className="absolute top-[943px] left-[125px] w-[448px] h-5 flex">
                <p className="mt-[-1.3px] w-[388px] h-5 ml-[30.3px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#4d4d4d] text-sm text-center tracking-[0] leading-5 whitespace-nowrap">
                    Universiti Teknologi Malaysia – Sistem Pengurusan Kewangan
                </p>
            </footer>
        </div>
    );
};
