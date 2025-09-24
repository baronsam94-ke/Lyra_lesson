'use client'

import Footer from "@/components/footer";
import { BookOpen, Clock, Users, Sparkles, Star, Quote } from 'lucide-react';
import dynamic from 'next/dynamic';

const Navbar = dynamic(() => import('@/components/navbar'), { ssr: false });
const Hero = dynamic(() => import('@/components/hero'), { ssr: false });

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      <Hero />
      
      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Transform Your Teaching with AI</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Create personalized, inclusive lesson plans in minutes, not hours. Our AI understands diverse learning needs and helps you reach every student.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Clock className="w-6 h-6" />, title: "Save Time", description: "Generate complete lesson plans in under 2 minutes" },
              { icon: <Users className="w-6 h-6" />, title: "Inclusive Learning", description: "Built-in accommodations for ADHD, Dyslexia, ELL, and more" },
              { icon: <BookOpen className="w-6 h-6" />, title: "Standards Aligned", description: "Automatically aligned with curriculum standards" },
              { icon: <Sparkles className="w-6 h-6" />, title: "AI-Powered", description: "Smart suggestions tailored to your students' needs" }
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Loved by Educators Everywhere</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Join thousands of teachers who have transformed their lesson planning with LyraLesson.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "5th Grade Teacher",
                content: "LyraLesson has completely changed how I plan lessons. The ADHD accommodations are spot-on and save me hours of research.",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "High School Science",
                content: "The Google Classroom integration is seamless. I can generate and share lesson plans with my students in just a few clicks.",
                rating: 5
              },
              {
                name: "Maria Rodriguez",
                role: "ESL Coordinator",
                content: "Finally, a tool that understands ELL students' needs. The differentiated activities are exactly what my students need.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-gray-300 mb-4" />
                <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-blue-100">Teachers Using LyraLesson</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500,000+</div>
              <div className="text-blue-100">Lesson Plans Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-100">Teacher Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}