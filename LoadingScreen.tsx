@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Mukta:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-serif: "Cormorant Garamond", Georgia, serif;
  --font-sans: "Poppins", system-ui, sans-serif;
  --font-marathi: "Mukta", sans-serif;
  
  --color-terracotta: #B55D3B;
  --color-charcoal: #1E1E1E;
  --color-gold: #D4AF37;
  --color-warm-white: #F8F7F4;
  --color-soft-beige: #FFF8F2;
  --color-dark-slate: #2A2A2A;
}

@layer base {
  html {
    scroll-behavior: smooth;
    font-family: var(--font-sans);
    background-color: var(--color-warm-white);
    color: var(--color-dark-slate);
    -webkit-tap-highlight-color: transparent;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-serif);
  }
}

/* Custom premium classes */
.glass {
  background: rgba(30, 30, 30, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(212, 175, 55, 0.15);
}

.glass-light {
  background: rgba(255, 248, 242, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(181, 93, 59, 0.1);
}

.text-stroke-gold {
  -webkit-text-stroke: 1px rgba(212, 175, 55, 0.5);
  color: transparent;
}

/* Hide default scrollbar but keep functional */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #1E1E1E;
}

::-webkit-scrollbar-thumb {
  background: #B55D3B;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #D4AF37;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-15px) rotate(5deg);
  }
}

.animate-float-slow {
  animation: float 8s ease-in-out infinite;
}

.animate-float-medium {
  animation: float 5s ease-in-out infinite;
}

/* Custom animations for page entering */
@keyframes reveal {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.reveal-in {
  animation: reveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
