tailwind.config = {
    theme: {
        extend: {
            colors: {
                'azul-uab': '#003366',
                'azul-secundario': '#001f3f',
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

                'text-floating': 'floatText 4s ease-in-out infinite',
                'text-floating-delayed': 'floatText 4s ease-in-out 1s infinite',
                'logo-spin-float': 'coinSpinOnly 12s linear infinite'
            }
        }
    }
};
