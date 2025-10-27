import React from 'react';
import { Plane, Globe, Video, Map, Users, Sparkles, ArrowRight, Star, MapPin } from 'lucide-react';
import Logo from '../Logo';

const ComingSoonLanding = () => {
  const features = [
    {
      icon: Video,
      title: 'Video-First Platform',
      description: 'Share authentic travel experiences through immersive videos that capture the real spirit of destinations.'
    },
    {
      icon: Map,
      title: 'Smart Itineraries',
      description: 'Create perfect travel plans with our intelligent itinerary maker powered by real traveler experiences.'
    },
    {
      icon: Users,
      title: 'Global Community',
      description: 'Connect with passionate explorers and content creators from around the world.'
    },
    {
      icon: Globe,
      title: 'Hidden Gems',
      description: 'Discover off-the-beaten-path locations and local secrets shared by fellow travelers.'
    },
    {
      icon: MapPin,
      title: 'Interactive Maps',
      description: 'Explore destinations through interactive maps with video pins and traveler insights.'
    },
    {
      icon: Star,
      title: 'Creator Tools',
      description: 'Powerful editing and sharing tools designed specifically for travel content creators.'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Waitlist Members' },
    { number: '50+', label: 'Countries' },
    { number: '1M+', label: 'Travel Videos' },
    { number: '24/7', label: 'Global Community' }
  ];

  const handleWaitlistRedirect = () => {
    window.open('https://jayamesh.com/tripclips/waitlist', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-6 h-6 bg-cyan-400/30 rounded-full"></div>
      </div>
      <div className="absolute top-40 right-20 animate-float delay-700">
        <div className="w-4 h-4 bg-blue-400/40 rounded-full"></div>
      </div>
      <div className="absolute bottom-32 left-20 animate-float delay-1200">
        <div className="w-8 h-8 bg-purple-400/20 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-4 border border-slate-700/50 shadow-2xl">
                <Logo showText={false} size="xl" />
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
              The Future of
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient bg-300%">
                Travel is Coming
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              We're building a revolutionary video-first platform where travelers share authentic experiences, 
              create perfect itineraries, and discover the world through each other's eyes.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16 lg:mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-500 group hover:scale-105"
            >
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-400 text-sm lg:text-base font-medium group-hover:text-slate-300 transition-colors">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 lg:mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-bold text-white text-xl group-hover:text-cyan-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl text-white font-semibold shadow-2xl shadow-blue-500/25 mb-8 group hover:shadow-cyan-500/40 transition-all duration-500">
            <Sparkles className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
            Launching Summer 2026
            <div className="ml-2 w-2 h-2 bg-white rounded-full animate-ping"></div>
          </div>
          
          <div className="space-y-8 max-w-2xl mx-auto">
            <p className="text-slate-300 text-lg lg:text-xl leading-relaxed">
              Join our exclusive waitlist to get early access, special founding member perks, 
              and be the first to experience the new way to travel.
            </p>
            
            <div className="space-y-4">
              <button
                onClick={handleWaitlistRedirect}
                className="group bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 text-white font-semibold py-5 px-12 rounded-2xl transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/20 border border-slate-700/50 hover:border-cyan-400/30 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-500/10 to-blue-500/0 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <span className="relative flex items-center justify-center gap-3">
                  Join Waitlist for Early Access
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <p className="text-slate-400 text-sm flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                Already interested? We'll notify you the moment we're ready!
                <Sparkles className="w-4 h-4" />
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 lg:mt-20 pt-8 border-t border-slate-700/50">
          <p className="text-slate-400">
            Follow our journey on Instagram 
            <a 
              href="https://instagram.com/tripclipsofficial" 
              className="text-cyan-400 hover:text-cyan-300 font-semibold ml-1 transition-colors hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              @tripclipsofficial
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
          background-size: 300% 300%;
        }
      `}</style>
    </div>
  );
};

export default ComingSoonLanding;