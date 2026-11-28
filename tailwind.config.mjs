/**
 * Brand palette taken from the Learnkul logo:
 *  - gold  : the 3D wordmark + laptop trim
 *  - ruby  : the tilak drop in the "U"
 *  - ink   : the black laptop screen (dark UI surfaces)
 */
const config = {
    content: ["./src/**/*.{js,jsx,mdx}"],
    theme: {
        extend: {
            colors: {
                gold: {
                    50: "#FFF9E5",
                    100: "#FFEFB8",
                    200: "#FFE285",
                    300: "#FFD24D",
                    400: "#F7BE1F",
                    500: "#E9A80B",
                    600: "#C68500",
                    700: "#9A6300",
                    800: "#6E4600",
                    900: "#4A2F00",
                },
                ruby: {
                    300: "#FF6B72",
                    400: "#EE3B45",
                    500: "#D31226",
                    600: "#A60D1E",
                },
                // Warm neutrals pulled from the logo's glossy black laptop + bone-white highlights
                ink: {
                    950: "#0D0C0B",
                    900: "#141210",
                    800: "#1B1916",
                    700: "#25221E",
                    600: "#332F29",
                    500: "#4A453D",
                    400: "#7C7568",
                    300: "#A39B8B",
                    200: "#C9C2B3",
                    100: "#EFE9DC",
                },
            },
            fontFamily: {
                sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
                display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
                mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
            },
            keyframes: {
                pulseRing: {
                    "0%": { transform: "scale(.9)", opacity: ".7" },
                    "100%": { transform: "scale(2.2)", opacity: "0" },
                },
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(18px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
            },
            animation: {
                "pulse-ring": "pulseRing 1.8s ease-out infinite",
                "fade-up": "fadeUp .7s cubic-bezier(.2,.7,.2,1) both",
            },
        },
    },
    plugins: [],
};
export default config;
