/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0F0F0F',
                card: '#171717',
                primary: '#F0F4FF',
                secondary: '#9CA3AF',
                accent: '#0052FF',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            borderRadius: {
                'card': '28px',
            },
            spacing: {
                '18': '4.5rem', // 72px for 8pt grid
            }
        },
    },
    plugins: [],
}
