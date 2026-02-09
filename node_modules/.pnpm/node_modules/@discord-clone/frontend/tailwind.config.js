/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                discord: {
                    gray: {
                        100: '#424549',
                        200: '#36393e',
                        300: '#2e3136',
                        400: '#1e2124',
                    },
                    blurple: '#7289da',
                    green: '#43b581',
                    red: '#f04747',
                }
            }
        },
    },
    plugins: [],
}
