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
        surface: {
          100: '#f0f0f1', // خاکستری روشن پس‌زمینه
          200: '#e1e2e4',
        },
      },
      boxShadow: {
        'ob-card': '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
      }
    },
  },
}