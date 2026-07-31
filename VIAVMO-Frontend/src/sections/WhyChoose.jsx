import React, { useEffect, useRef, useState } from 'react'
import { Shield, Zap, Heart, Target, Users, Award, Sparkles } from 'lucide-react'

const WhyChoose = () => {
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

  const reasons = [
    {
      icon: Zap,
      title: 'Innovation-Driven',
      description: 'We continuously explore modern technologies and creative approaches.',
      color: 'from-yellow-400 to-orange-400'
    },
    {
      icon: Shield,
      title: 'Quality-Focused',
      description: 'Every product is reliable, maintainable, secure, and built to perform.',
      color: 'from-blue-400 to-cyan-400'
    },
    {
      icon: Target,
      title: 'Business Understanding',
      description: 'We don\'t just develop software—we understand your business objectives.',
      color: 'from-purple-400 to-pink-400'
    },
    {
      icon: Users,
      title: 'Long-Term Partnership',
      description: 'We support continuous improvement and future growth beyond delivery.',
      color: 'from-green-400 to-teal-400'
    },
    {
      icon: Heart,
      title: 'User-Centered',
      description: 'Every solution focuses on delivering meaningful experiences for users.',
      color: 'from-red-400 to-pink-400'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain high standards in design, development, and delivery.',
      color: 'from-indigo-400 to-purple-400'
    }
  ]

  return (
    <section ref={sectionRef} className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-50 rounded-full filter blur-3xl opacity-30"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary-50 rounded-full filter blur-3xl opacity-30"></div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wider rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="section-title mb-4">
            Why Choose{' '}
            <span className="gradient-text bg-200 animate-gradient">VIAVMO</span>
          </h2>
          <p className="section-subtitle">
            Technology decisions can define the future of a business. We focus on building solutions 
            that provide lasting value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className={`group bg-gray-50 rounded-2xl p-8 hover:bg-white transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-primary-100 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${reason.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <reason.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary-600 transition-colors">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {reason.description}
              </p>
              <div className="mt-4 w-12 h-1 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChoose