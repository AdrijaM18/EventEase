import React from 'react';
import LoginRegister from './LoginRegister';
import { Calendar, Users, Star, Zap } from 'lucide-react';

const Home = ({ onLogin }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Welcome Text */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent leading-tight">
                Welcome to
              </h1>
              <h1 className="text-6xl lg:text-8xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
                EventEase
              </h1>
            </div>
            
            <p className="text-xl lg:text-2xl text-gray-300 max-w-2xl leading-relaxed">
              Your ultimate platform for creating, managing, and experiencing unforgettable events. 
              From intimate gatherings to grand celebrations.
            </p>
            
            {/* Feature highlights */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="flex items-center space-x-3 text-gray-300">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Calendar className="w-6 h-6 text-purple-400" />
                </div>
                <span className="text-lg">Easy Planning</span>
              </div>
              
              <div className="flex items-center space-x-3 text-gray-300">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-lg">Team Collaboration</span>
              </div>
              
              <div className="flex items-center space-x-3 text-gray-300">
                <div className="p-2 bg-pink-500/20 rounded-lg">
                  <Star className="w-6 h-6 text-pink-400" />
                </div>
                <span className="text-lg">Premium Experience</span>
              </div>
              
              <div className="flex items-center space-x-3 text-gray-300">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                  <Zap className="w-6 h-6 text-indigo-400" />
                </div>
                <span className="text-lg">Real-time Updates</span>
              </div>
            </div>
          </div>
          
          {/* Right Side - Login/Register Box */}
          <div className="flex justify-center lg:justify-end">
            <LoginRegister onLogin={onLogin} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;