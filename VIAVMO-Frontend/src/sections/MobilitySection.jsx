import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Car, Users, Leaf, ArrowRight, Shield, Clock, Star } from 'lucide-react'

const MobilitySection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const features = [
    { icon: Car, text: 'Smart ride sharing for daily commutes' },
    { icon: Users, text: 'Connect with people sharing similar journeys' },
    { icon: Leaf, text: 'Sustainable transportation for better future' },
    { icon: Shield, text: 'Safe & secure verified users' },
    { icon: Clock, text: 'Real-time tracking and updates' },
    { icon: Star, text: 'Affordable and convenient commuting' },
  ]

  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 5 + Math.random() * 5,
    size: 2 + Math.random() * 4,
  }))

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden">
      {/* Background with gradient - Using your brand colors */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900 via-teal-900 to-slate-900 animate-gradient bg-200"></div>
      
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.12),_transparent_35%)]"></div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
          ></div>
        ))}
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-white font-semibold text-sm uppercase tracking-wider rounded-full">
              Our Flagship Product
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              VIAVMO <span className="text-cyan-400">Mobility</span>
            </h2>
            <p className="text-lg text-white/70 leading-relaxed">
              Redefining The Future Of Shared Transportation through intelligent carpooling 
              and mobility-sharing.
            </p>
            
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors group"
                >
                  <div className="bg-white/10 p-2 rounded-lg group-hover:bg-white/20 transition-colors">
                    <feature.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>

            <Link
              to="/products"
              className="inline-flex items-center bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
            >
              Explore Mobility
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className={`hidden lg:block ${isVisible ? 'animate-fade-in-right' : 'opacity-0'}`}>
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500/20 rounded-3xl blur-3xl"></div>
              
              <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="text-center">
                  <div className="text-7xl mb-4 animate-float">🚗</div>
                  <h3 className="text-2xl font-bold text-white mb-2">Smart Mobility Platform</h3>
                  <p className="text-white/70">
                    Making commuting more affordable, convenient, connected, and sustainable.
                  </p>
                  
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    <div className="bg-white/10 rounded-xl p-3">
                      <div className="text-2xl font-bold text-cyan-400">1K+</div>
                      <div className="text-xs text-white/60">Rides Daily</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3">
                      <div className="text-2xl font-bold text-cyan-400">500+</div>
                      <div className="text-xs text-white/60">Active Users</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3">
                      <div className="text-2xl font-bold text-cyan-400">4.8★</div>
                      <div className="text-xs text-white/60">User Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MobilitySection