import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Target as TargetIcon, Globe, ArrowRight, Rocket, Sparkles } from 'lucide-react'

const Vision = () => {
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

  return (
    <section ref={sectionRef} className="section-padding gradient-bg relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-100/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-secondary-100/30 to-transparent"></div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <div className="flex items-center space-x-2">
              <Eye className="w-8 h-8 text-primary-600" />
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
                Our Vision
              </span>
            </div>
            
            <h2 className="section-title">
              Building The{' '}
              <span className="gradient-text bg-200 animate-gradient">Future</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              To become a globally recognized technology company that creates innovative digital products, 
              delivers exceptional software solutions, and develops technologies that positively impact 
              businesses and communities worldwide.
            </p>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-2 rounded-lg">
                  <TargetIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Mission</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Empower businesses and individuals through innovative technology solutions while 
                    building products that solve meaningful challenges.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gradient-primary text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              Join Our Journey
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className={`${isVisible ? 'animate-fade-in-right' : 'opacity-0'}`}>
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <div className="flex items-center justify-center mb-6">
                <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center shadow-lg animate-float">
                  <Globe className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-center mb-6">Looking Ahead</h3>
              
              <div className="space-y-4">
                <div className="group flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                  <div>
                    <div className="text-xs font-semibold text-primary-500 uppercase tracking-wider">Today</div>
                    <p className="text-gray-600 text-sm">
                      We help businesses transform their ideas into digital solutions.
                    </p>
                  </div>
                </div>
                
                <div className="group flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-2 h-2 bg-secondary-500 rounded-full mt-2"></div>
                  <div>
                    <div className="text-xs font-semibold text-secondary-500 uppercase tracking-wider">Tomorrow</div>
                    <p className="text-gray-600 text-sm">
                      We aim to create products and platforms that redefine industries.
                    </p>
                  </div>
                </div>
                
                <div className="group flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-100">
                  <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mt-2"></div>
                  <div>
                    <div className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Future</div>
                    <p className="text-gray-700 text-sm font-medium">
                      Every solution brings us closer to becoming a globally impactful technology company.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-center space-x-2">
                <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
                <span className="w-2 h-2 bg-secondary-400 rounded-full animate-pulse animation-delay-200"></span>
                <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse animation-delay-400"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Vision