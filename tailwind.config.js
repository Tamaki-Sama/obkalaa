// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ef4056', // قرمز اصلی
          dark: '#c13446',
        },
        secondary: '#008eb2', // آبی برای لینک‌ها و وضعیت‌ها
        accent: {
          DEFAULT: '#00ffff',
          hover: '#00b2b2',
        },
        surface: {
          100: '#f0f0f1', // خاکستری روشن پس‌زمینه
          200: '#e1e2e4',
        },
        success: '#10b981',
        warning: 'rgb(255, 125, 125)',
        error: '#ef4444',
      },
      boxShadow: {
        'ob-card': '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
        'sm': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.5rem',
        'lg': '0.75rem',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '300ms',
        'slow': '500ms',
      },
    },
  },
}