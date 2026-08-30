/** @type {import('tailwindcss').Config} */
// ⚠️  RECONSTRUCTED from detected class usage — verify before using
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        // Detected CSS custom properties:
        'framer-text-color': '#000',
        // Detected color usage: 
      },
      fontFamily: {
        // Detected fonts from CSS: Google Sans, Inter, General Sans, BDO Grotesk Variable, Google Sans Placeholder, Inter Placeholder, General Sans Placeholder, sans-serif, var(--font-family), var(--framer-font-family), var(--framer-link-font-family, var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-font-family-preview, var(--framer-blockquote-font-family-bold, var(--framer-blockquote-font-family-italic, var(--framer-blockquote-font-family-bold-italic, var(--framer-code-font-family, var(--framer-font-family, var(--framer-input-font-family)
        'google-sans': ['Google Sans', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'general-sans': ['General Sans', 'sans-serif'],
        'bdo-grotesk-variable': ['BDO Grotesk Variable', 'sans-serif'],
        'google-sans-placeholder': ['Google Sans Placeholder', 'sans-serif'],
        'inter-placeholder': ['Inter Placeholder', 'sans-serif'],
        'general-sans-placeholder': ['General Sans Placeholder', 'sans-serif'],
        'sans-serif': ['sans-serif', 'sans-serif'],
        'var(--font-family)': ['var(--font-family)', 'sans-serif'],
        'var(--framer-font-family)': ['var(--framer-font-family)', 'sans-serif'],
        'var(--framer-link-font-family': ['var(--framer-link-font-family', 'sans-serif'],
        'var(--framer-link-hover-font-family': ['var(--framer-link-hover-font-family', 'sans-serif'],
        'var(--framer-link-current-font-family': ['var(--framer-link-current-font-family', 'sans-serif'],
        'var(--framer-font-family-preview': ['var(--framer-font-family-preview', 'sans-serif'],
        'var(--framer-blockquote-font-family-bold': ['var(--framer-blockquote-font-family-bold', 'sans-serif'],
        'var(--framer-blockquote-font-family-italic': ['var(--framer-blockquote-font-family-italic', 'sans-serif'],
        'var(--framer-blockquote-font-family-bold-italic': ['var(--framer-blockquote-font-family-bold-italic', 'sans-serif'],
        'var(--framer-code-font-family': ['var(--framer-code-font-family', 'sans-serif'],
        'var(--framer-font-family': ['var(--framer-font-family', 'sans-serif'],
        'var(--framer-input-font-family)': ['var(--framer-input-font-family)', 'sans-serif'],
      },
      borderRadius: {
        // Detected values: inherit, 20px, 3px, var(--framer-blockquote-text-background-radius,var(--framer-text-background-radius,initial)), var(--framer-link-text-background-radius,initial), var(--framer-link-hover-text-background-radius,var(--framer-link-text-background-radius,var(--framer-text-background-radius,initial)))
      },
      boxShadow: {
        // Detected values:
        'custom-0': 'var(--framer-input-box-shadow)',
        'custom-1': 'var(--framer-input-focused-box-shadow,var(--framer-input-box',
      },
      screens: {
        // Detected breakpoints: 1200px, 809px, 810px
      },
      keyframes: {
        // Detected keyframes: filmRunnerCoinSpin, filmRunnerCoinBurst, filmRunnerScorePop, filmRunnerShake, filmRunnerFlash, filmRunnerFadeUp, filmRunnerPuff
      },
    },
  },
  plugins: [
    // Detected — add as needed:
    // require('@tailwindcss/typography'),
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/aspect-ratio'),
  ],
};
