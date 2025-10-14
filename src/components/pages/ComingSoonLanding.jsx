import React from 'react';
import { Plane, Globe, Video, Map, Users, Sparkles } from 'lucide-react';
import Logo from '../Logo';

const ComingSoonLanding = () => {
  const features = [
    {
      icon: Video,
      title: 'Video-First Platform',
      description: 'Share authentic travel experiences through video'
    },
    {
      icon: Map,
      title: 'Make Itineraries',
      description: 'Plan perfect trips with out itinierary maker.'
    },
    {
      icon: Users,
      title: 'Travel Community',
      description: 'Connect with explorers and creators worldwide'
    },
    {
      icon: Globe,
      title: 'Global Discovery',
      description: 'Explore hidden gems and popular destinations'
    }
  ];

  const handleWaitlistRedirect = () => {
    window.open('https://jayamesh.com/tripclips/waitlist', '_blank'); // Replace with your actual waitlist link
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="relative">
               <Logo showText={false} size={"xl"}/>
           
              
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            The Future of
            <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Travel is Coming
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            We're building a revolutionary video-first platform where travelers share authentic experiences, 
            create perfect itineraries, and discover the world through each other's eyes.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Launch Info & CTA */}
        <div className="text-center">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl text-white font-semibold shadow-lg mb-8">
            <Sparkles className="w-5 h-5 mr-2" />
            Launching Summer 2026
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-700 text-lg">
              Join our exclusive waitlist to get early access, special founding member perks, 
              and be the first to experience the new way to travel.
            </p>
            
            <button
              onClick={handleWaitlistRedirect}
              className="bg-gray-900 hover:bg-gray-800 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Join Waitlist for Early Access
            </button>
            
            <p className="text-sm text-gray-500 mt-4">
              Already interested? We'll notify you the moment we're ready! ✨
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-gray-200/50">
          <p className="text-gray-500">
            Follow our journey on Instagram 
            <a 
              href="https://instagram.com/tripclipsofficial" 
              className="text-blue-600 hover:text-blue-700 font-semibold ml-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              @tripclipsofficial
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonLanding;