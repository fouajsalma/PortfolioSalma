import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl opacity-50 animate-pulse" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content - Left Column (appears below on mobile) */}
          <div className="order-2 lg:order-1 text-left lg:text-left">
            <div className="mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <span className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium">
                Welcome to my portfolio
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up"
              style={{ animationDelay: '0.2s' }}
            >
              <span className="block text-foreground">Salma Fouaj</span>
              <span className="block bg-gradient-to-r from-accent via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient">
                Full Stack Developer
              </span>
            </h1>

            <p
              className="text-lg text-muted-foreground mb-8 max-w-xl animate-slide-up"
              style={{ animationDelay: '0.3s' }}
            >
              Specialized in React, Laravel, and modern web technologies. Crafting intuitive interfaces and robust backend systems. Based in Casablanca, Morocco.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 mb-8 animate-slide-up"
              style={{ animationDelay: '0.4s' }}
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 hover:scale-105"
              >
                View My Work
                <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-accent/50 text-accent font-medium rounded-lg hover:bg-accent/10 transition-colors duration-300"
              >
                Get in Touch
              </a>
            </div>

            {/* Social Links */}
            <div
              className="flex gap-4 animate-slide-up"
              style={{ animationDelay: '0.5s' }}
            >
              <a
                href="https://github.com/fouajsalma"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border hover:border-accent hover:text-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border hover:border-accent hover:text-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:fouajsalma40@gmail.com"
                className="p-3 rounded-lg border border-border hover:border-accent hover:text-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          {/* Image - Right Column (appears above on mobile) */}
          <div className="order-1 lg:order-2 flex justify-center animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
            <div className="relative w-64 h-80 md:w-72 md:h-96 lg:w-80 lg:h-[420px] group">
              {/* Gradient border background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent via-blue-500 to-purple-500 rounded-3xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />
              
              {/* Card container with shadow */}
              <div className="absolute inset-0 bg-card rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-shadow duration-500">
                {/* Image wrapper */}
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    src="/image.png"
                    alt="Salma Fouaj - Full Stack Developer"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    priority
                  />
                  
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Floating accent border */}
              <div className="absolute inset-0 rounded-3xl border border-accent/30 group-hover:border-accent/60 transition-colors duration-500 pointer-events-none" />

              {/* Animated floating element */}
              <div className="absolute -inset-1 bg-gradient-to-r from-accent via-blue-500 to-accent rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-accent rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
