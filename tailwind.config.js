import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                "foundation-reddark": "var(--foundation-reddark)",
                "foundation-reddark-active": "var(--foundation-reddark-active)",
                "foundation-reddark-hover": "var(--foundation-reddark-hover)",
                "foundation-reddarker": "var(--foundation-reddarker)",
                "foundation-redlight": "var(--foundation-redlight)",
                "foundation-redlight-active": "var(--foundation-redlight-active)",
                "foundation-redlight-hover": "var(--foundation-redlight-hover)",
                "foundation-rednormal": "var(--foundation-rednormal)",
                "foundation-rednormal-active": "var(--foundation-rednormal-active)",
                "foundation-rednormal-hover": "var(--foundation-rednormal-hover)",
            },
        },
    },

    plugins: [forms], 
};