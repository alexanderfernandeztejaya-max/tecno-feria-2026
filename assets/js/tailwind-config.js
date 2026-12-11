tailwind.config = {
    theme: {
        extend: {
            colors: {
                'azul-uab': '#003366',
                'azul-secundario': '#001f3f',
<<<<<<< HEAD
                'azul-login': '#061a33',
=======
>>>>>>> 1b26567d4740e7e60c2c8b5985b7799cdadfe84a
                'rojo-uab': '#d32f2f',
                'azul-visitante': '#005f73',
                'celeste-enlace': '#4db8ff',
                'oro': '#FFD700',
                'plata': '#C0C0C0',
                'bronce': '#CD7F32'
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
<<<<<<< HEAD
                slideRight: {
                    '0%': { opacity: '0', transform: 'translateX(30px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' }
                },
=======
>>>>>>> 1b26567d4740e7e60c2c8b5985b7799cdadfe84a
                floatText: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                coinSpinOnly: {
                    '0%': { transform: 'perspective(1000px) rotateY(0deg)' },
                    '50%': { transform: 'perspective(1000px) rotateY(180deg)' },
                    '100%': { transform: 'perspective(1000px) rotateY(360deg)' }
                }
            },
            animation: {
                'section-animate': 'fadeInUp 0.5s ease-out forwards',
<<<<<<< HEAD
                'fade-up': 'fadeInUp 0.6s ease-out forwards',
                'slide-right': 'slideRight 0.7s ease-out forwards',
=======
>>>>>>> 1b26567d4740e7e60c2c8b5985b7799cdadfe84a
                'text-floating': 'floatText 4s ease-in-out infinite',
                'text-floating-delayed': 'floatText 4s ease-in-out 1s infinite',
                'logo-spin-float': 'coinSpinOnly 12s linear infinite'
            }
        }
    }
};
