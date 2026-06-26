import type { Config } from "tailwindcss";

export default {
    content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./hooks/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                midnight: "#02030a",
                aurora: "#b29cff",
                blush: "#f2d3ee",
                opal: "#abf7ff",
                glass: "rgba(255,255,255,0.12)",
                rose: "#ff8ccf"
            },
            boxShadow: {
                glow: "0 0 120px rgba(181, 138, 255, 0.16)",
                soft: "0 25px 90px rgba(0, 0, 0, 0.18)"
            },
            backgroundImage: {
                dream: "radial-gradient(circle at top, rgba(215, 160, 255, 0.2), transparent 40%), radial-gradient(circle at bottom right, rgba(255, 207, 219, 0.25), transparent 35%), linear-gradient(180deg, rgba(5, 5, 22, 0.95), rgba(24, 11, 55, 0.98))"
            },
            fontFamily: {
                serif: ["Cormorant Garamond", "serif"],
                display: ["Inter", "ui-sans-serif", "system-ui"]
            }
        }
    },
    plugins: []
} satisfies Config;
