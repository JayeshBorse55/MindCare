import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Clock, Star, Heart, Users, Award } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Home: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data is encrypted and protected with the highest security standards.'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Access support whenever you need it, day or night.'
    },
    {
      icon: Star,
      title: 'Expert Care',
      description: 'Licensed professionals and evidence-based approaches.'
    },
    {
      icon: Heart,
      title: 'Compassionate Support',
      description: 'Understanding and non-judgmental care for your journey.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Working Professional',
      content: 'MindCare has been a game-changer for managing my anxiety. The platform is intuitive and my therapist truly understands my needs.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Student',
      content: 'The comprehensive approach to mental health support has helped me develop better coping strategies and maintain my wellbeing.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'New Parent',
      content: 'Having access to professional support and community resources has been incredible during this challenging time in my life.',
      rating: 5
    }
  ];

  const stats = [
    { number: '10k+', label: 'Happy Users' },
    { number: '24/7', label: 'Support Available' },
    { number: '500+', label: 'Licensed Therapists' },
    { number: '4.9★', label: 'Average Rating' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                  Your Mental Health
                  <span className="block text-blue-300">Journey Starts Here</span>
                </h1>
                <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                  Professional mental health support platform offering comprehensive care, 
                  personalized treatment, and a supportive community for your wellbeing journey.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/signup"
                    className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 flex items-center justify-center group"
                  >
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/login"
                    className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition-all duration-300 text-center"
                  >
                    Sign In
                  </Link>
                </div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={200}>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="grid grid-cols-2 gap-6">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-3xl font-bold text-blue-300">{stat.number}</div>
                        <div className="text-sm text-blue-100">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Comprehensive Mental Health Care
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We provide a holistic approach to mental health, combining professional therapy, 
                self-care tools, community support, and innovative technology to support your wellbeing.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 100}>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  At MindCare, we believe that mental health support should be accessible, 
                  personalized, and comprehensive. Our platform combines the expertise of 
                  licensed professionals with innovative technology to provide you with 
                  the tools and support you need.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Whether you're seeking therapy, looking to track your mood, wanting to 
                  connect with others, or need immediate support, we're here to guide you 
                  every step of the way.
                </p>
                <div className="flex items-center space-x-4">
                  <Award className="h-8 w-8 text-blue-600" />
                  <span className="text-lg font-medium text-gray-900">
                    Trusted by thousands of users worldwide
                  </span>
                </div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={200}>
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Mental health support"
                  className="rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-blue-600/10 rounded-xl"></div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What Our Users Say
              </h2>
              <p className="text-xl text-gray-600">
                Real stories from people who've found help and hope with MindCare.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} delay={index * 200}>
                <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of people who have found better mental health with MindCare.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300 flex items-center justify-center group"
              >
                Start Free Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition-all duration-300"
              >
                Sign In
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;