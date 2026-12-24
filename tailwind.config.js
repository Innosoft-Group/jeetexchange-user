/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      backgroundImage: {
        'exposure-gradient': 'linear-gradient(90deg, #003d1c, #008004 26%, #003d1c)',
        'section-gradient': 'var(--section-bg)'
      },
      colors: {
        // Background Colors
        darkPanelBg: '#005199',
        primaryBg: 'var(--primary-bgcolork)',
        headerBg: 'var(--header-bgcolork)',
        secondaryBg: 'var(--secondary-bgcolork)',
        sideMenuBg: 'var(--sidemenu-iconbg)',
        bodyBg: 'var(--bodybg)',
        cardBg: 'var(--card-bg)',
        balanceBox: 'var(--balance-box)',
        mobileFooterBg: 'var(--mobile-footerbg)',
        mobileBetSlipBg: 'var(--mobilebetslip-bg)',
        popupProfileBox: 'var(--popup-profilebox)',
        modelBg: 'var(--model-bg)',
        keypadBg: 'var(--keypad-bg)',
        loginInputBg: 'var(--login-input-bg)',
        cashoutBtnBg: 'var(--cashout-btn-bg)',
        inplayHorseBtnBg: 'var(--inplay-horse-btn-bg)',
        fancyPartBg: 'var(--fancypartbg)',
        paginationBg: 'var(--paginationbg)',

        // Text Colors
        primaryText: 'var(--primary-textcolork)',
        headerText: 'var(--headermenu-textcolor)',
        eventText: 'var(--event-textcolor)',
        textWhite: 'var(--text-white)',
        textBlack: 'var(--text-black)',
        success: 'var(--text-green)',
        danger: 'var(--text-red)',
        fancyText: 'var(--fancy-text)',
        minimumAmount: 'var(--minimumamount)',
        mobileBetSlipText: 'var(--mobilebetslip-textcolor)',
        popupProfileText: 'var(--popup-profiletextwhite)',
        bannerBtnText: 'var(--bannerbtn-text)',
        rememberMeText: 'var(--rememberme-text-color)',
        registerText: 'var(--register-text-colour)',
        uploadIcon: 'var(--upload-icon-color)',
        minMaxText: 'var(--minmax-textcolor)',
        minMaxTextBetSlip: 'var(--minmax-textcolor-betslip)',
        oddsSmall: 'var(--odds-small-color)',
        paginationText: 'var(--paginationtextcolor)',
        newLoginHeader: 'var(--newloginheadercolor)',

        // Borders
        borderColor: 'var(--bottomborder)',
        inputBorder: 'var(--inputborder-color)',
        tableBorder: 'var(--table-border-color)',
        loginInputBorder: 'var(--login-input-border)',
        headerBottomBorder: 'var(--headermenu-bottomborder)',
        registerBottomBorder: 'var(--register-bottom-border)',

        // Misc Colors
        bg1x2: 'var(--bg-1x2)',
        suspendedBg: 'var(--suspended-bg)',
        suspendedText: 'var(--suspended-text)',
        btnDarkBg: 'var(--btn-dark-bg)',
        mobileBetSlipActive: 'var(--mobilebetslip-btnactive)',
        marqueeBg: 'var(--marquee-bg)',
        sideTreeBg: 'var(--sidetree-bg)',
      },
      // colors: {
      //   border: 'hsl(var(--border))',
      //   input: 'hsl(var(--input))',
      //   ring: 'hsl(var(--ring))',
      //   background: 'hsl(var(--background))',
      //   foreground: 'hsl(var(--foreground))',
      //   primary: {
      //     DEFAULT: 'hsl(var(--primary))',
      //     foreground: 'hsl(var(--primary-foreground))',
      //   },
      //   secondary: {
      //     DEFAULT: 'hsl(var(--secondary))',
      //     foreground: 'hsl(var(--secondary-foreground))',
      //   },
      //   destructive: {
      //     DEFAULT: 'hsl(var(--destructive))',
      //     foreground: 'hsl(var(--destructive-foreground))',
      //   },
      //   muted: {
      //     DEFAULT: 'hsl(var(--muted))',
      //     foreground: 'hsl(var(--muted-foreground))',
      //   },
      //   accent: {
      //     DEFAULT: 'hsl(var(--accent))',
      //     foreground: 'hsl(var(--accent-foreground))',
      //   },
      //   popover: {
      //     DEFAULT: 'hsl(var(--popover))',
      //     foreground: 'hsl(var(--popover-foreground))',
      //   },
      //   card: {
      //     DEFAULT: 'hsl(var(--card))',
      //     foreground: 'hsl(var(--card-foreground))',
      //   },
      // },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
        'fade-in': {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        'fade-out': {
          from: { opacity: 1 },
          to: { opacity: 0 },
        },
        'slide-in-from-top': {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-bottom': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-from-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'colorChange-red-yellow': {
          '0%, 100%': { color: '#ca1616' },
          '50%': { color: '#fec733' },
        },
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'fade-out': 'fade-out 0.2s ease-out',
        'slide-in-from-top': 'slide-in-from-top 0.3s ease-out',
        'slide-in-from-bottom': 'slide-in-from-bottom 0.3s ease-out',
        'slide-in-from-left': 'slide-in-from-left 0.3s ease-out',
        'slide-in-from-right': 'slide-in-from-right 0.3s ease-out',
        'colorChange-red-yellow': 'colorChange-red-yellow 1.4s ease-in-out infinite',
        marquee: 'marquee 10s linear infinite',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: [
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
