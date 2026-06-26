import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { siteMetadata } from "@/lib/metadata";
import { ClientProviders } from "@/components/providers/ClientProviders";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap"
});

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-cormorant",
    display: "swap"
});

export const metadata: Metadata = {
    title: siteMetadata.title,
    description: siteMetadata.description,
    metadataBase: new URL("https://romantic-aurora.vercel.app"),
    openGraph: {
        type: "website",
        title: siteMetadata.title,
        description: siteMetadata.description,
        url: "https://romantic-aurora.vercel.app",
        images: [
            {
                url: "/favicon.svg",
                width: 256,
                height: 256,
                alt: "Romantic Aurora"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: siteMetadata.title,
        description: siteMetadata.description,
        images: ["/favicon.svg"]
    },
    icons: {
        icon: "/favicon.svg",
        apple: "/favicon.svg"
    }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning className={`${inter.variable} ${cormorant.variable}`}>
            <body className="min-h-screen bg-dream font-display text-white antialiased">
                <ClientProviders>{children}</ClientProviders>
            </body>
        </html>
    );
}
