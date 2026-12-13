import Guide from "@/components/brand/Guide";
import type { Metadata } from "next";
import { Manrope, Geist_Mono, Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Header, Footer } from "@/components/brand/Studio";
import "./globals.css";
import "./brand.css";

const manrope=Manrope({variable:"--font-manrope",subsets:["latin"],display:"swap"});
const mono=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"],display:"swap"});
const space=Space_Grotesk({variable:"--font-space-grotesk",subsets:["latin"],display:"swap"});
const inter=Inter({variable:"--font-inter",subsets:["latin"],display:"swap"});
const legacyMono=JetBrains_Mono({variable:"--font-jetbrains-mono",subsets:["latin"],display:"swap"});
export const metadata:Metadata={title:{default:"Alpha Company — Independent software studio",template:"%s | Alpha Company"},description:"Good ideas deserve to be built. We design and build digital products around your needs.",metadataBase:new URL("https://alphacompany.tech"),icons:{icon:"/alpha-icon.svg"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en" className={ [manrope.variable,mono.variable,space.variable,inter.variable,legacyMono.variable].join(" ") }><body className="alpha-site"><Header/>{children}<Footer/><Guide/></body></html>}
