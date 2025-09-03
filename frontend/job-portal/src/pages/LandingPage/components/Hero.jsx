import { motion, useMotionValue, useTransform } from "framer-motion";
import { Search, ArrowRight, Users, Building2, TrendingUp, Target, Shield, Zap, Play, Star, Award, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useEffect, useRef, useState } from "react";

const Hero = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
  const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

  const handleMouseMove = (event) => {
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPosition = event.clientX - rect.left - width / 2;
    const mouseYPosition = event.clientY - rect.top - height / 2;
    
    mouseX.set(mouseXPosition);
    mouseY.set(mouseYPosition);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const stats = [
    { icon: Users, label: "Active Job Seekers", value: "2.4M+", description: "Talented professionals ready to work" },
    { icon: Building2, label: "Companies", value: "50K+", description: "From startups to Fortune 500" },
    { icon: TrendingUp, label: "Jobs Filled", value: "150K+", description: "Successful placements this year" },
  ];

  const features = [
    {
      icon: Target,
      title: "Precision Matching",
      description: "AI-powered algorithms connect the right talent with the right opportunities"
    },
    {
      icon: Shield,
      title: "Verified Profiles",
      description: "All candidates and companies are thoroughly vetted for authenticity"
    },
    {
      icon: Zap,
      title: "Quick Hiring",
      description: "Reduce hiring time by up to 70% with our streamlined process"
    }
  ];

  const jobPositions = [
    { title: "Full-Stack Developer", company: "ISMT, Tinkune", salary: "$120K - $160K", remote: true },
    { title: "Data Scientist", company: "TechCorp Inc.", salary: "$100K - $140K", remote: true },
    { title: "UX Designer", company: "Creative Labs", salary: "$90K - $130K", remote: false }
  ];

  const [currentJobIndex, setCurrentJobIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentJobIndex((prev) => (prev + 1) % jobPositions.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-white  pt-28 pb-24 min-h-screen flex items-center overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center  pl-32 justify-between gap-12">
          {/* Left Content */}
          <div className="flex-1 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 font-medium text-sm mb-6 shadow-sm"
              >
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></span>
                The #1 Job Portal for Tech Professionals
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              >
                Launch Your
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2">
                  Tech Career
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl text-gray-600 mb-10 leading-relaxed"
              >
                Join thousands of professionals who've accelerated their careers with our platform. 
                From startups to tech giants, find opportunities that match your skills and ambitions.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg overflow-hidden"
                  onClick={() => navigate("/find-jobs")}
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <Search className="w-5 h-5" />
                    <span>Explore Opportunities</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>

                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 4px 14px rgba(0, 0, 0, 0.1)" }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-300 hover:shadow-md transition-all duration-300 flex items-center space-x-2"
                  onClick={() => {
                    navigate(
                      isAuthenticated && user?.role === "employer"
                        ? "/employer-dashboard"
                        : "/login"
                    );
                  }}
                >
                  <span>For Employers</span>
                  <Building2 className="w-5 h-5" />
                </motion.button>
              </motion.div>

              {/* Trust Badge */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex items-center space-x-4 mb-8"
              >
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-white flex items-center justify-center shadow-sm">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                  ))}
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-semibold">Trusted by</span> thousands of professionals worldwide
                </div>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="grid grid-cols-3 gap-6 max-w-md border-t pt-6 border-gray-100"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                    className="text-center group"
                  >
                    <stat.icon className="w-6 h-6 text-blue-500 mx-auto mb-2 group-hover:text-purple-600 transition-colors" />
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-600 font-medium uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Right Content - Visual Element */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative"
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: "1000px" }}
            >
              {/* Main Card */}
              <motion.div 
                style={{ 
                  rotateX: rotateX,
                  rotateY: rotateY,
                  transformStyle: "preserve-3d"
                }}
                className="relative mr-24 w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-blue-50 to-purple-100 rounded-3xl overflow-hidden shadow-2xl border border-white/20"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Main card content */}
                <div className="absolute inset-0  flex items-center justify-center p-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Animated job titles */}
                    <motion.div 
                      key={currentJobIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5 }}
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{jobPositions[currentJobIndex].title}</h3>
                      <p className="text-gray-600 font-medium text-sm mb-4">{jobPositions[currentJobIndex].company} • {jobPositions[currentJobIndex].salary}</p>
                      <div className={`${jobPositions[currentJobIndex].remote ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'} text-xs font-medium px-3 py-1 rounded-full inline-block`}>
                        {jobPositions[currentJobIndex].remote ? 'Remote Friendly' : 'On-Site'}
                      </div>
                    </motion.div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <motion.div 
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: isHovered ? [0, 5, 0] : 0
                  }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute top-6 -left-4 w-20 h-20 bg-white rounded-xl shadow-lg flex items-center justify-center border border-gray-100"
                >
                  <Award className="w-8 h-8 text-blue-600" />
                </motion.div>
                
                <motion.div 
                  animate={{ 
                    y: [0, 10, 0],
                    rotate: isHovered ? [0, -5, 0] : 0
                  }}
                  transition={{ repeat: Infinity, duration: 5, delay: 0.5 }}
                  className="absolute bottom-6 -right-4 w-16 h-16 bg-white rounded-xl shadow-lg flex items-center justify-center border border-gray-100"
                >
                  <Star className="w-6 h-6 text-purple-600 fill-current" />
                </motion.div>

                {/* Shine effect on hover */}
                {isHovered && (
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                  />
                )}
              </motion.div>
              
              {/* Background decorative elements */}
              <div className="absolute -z-10 top-8 -right-8 w-32 h-32 bg-blue-200 rounded-full blur-xl opacity-40 animate-pulse-slow"></div>
              <div className="absolute -z-10 bottom-8 -left-8 w-40 h-40 bg-purple-200 rounded-full blur-xl opacity-40 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
              
              {/* Animated circles */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                className="absolute -z-20 -top-16 -right-16 w-56 h-56 border-2 border-blue-200 rounded-full opacity-30"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                className="absolute -z-20 -bottom-16 -left-16 w-64 h-64 border-2 border-purple-200 rounded-full opacity-30"
              />
            </motion.div>
          </div>
        </div>

        {/* Features Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mb-4 group-hover:from-blue-200 group-hover:to-purple-200 transition-colors">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
              <div className="mt-4 flex items-center text-sm text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <CheckCircle className="w-4 h-4 mr-1" />
                Learn more
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-6">Ready to take the next step in your career?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
            onClick={() => navigate("/signup")}
          >
            <Play className="w-5 h-5 mr-2" />
            Get Started Now
          </motion.button>
        </motion.div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-10 w-72 h-72 bg-purple-100 rounded-full blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full blur-3xl opacity-10"></div>
      </div>

      {/* Animated gradient orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.08, 0.05]
        }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.03, 0.06, 0.03]
        }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl"
      />
    </section>
  );
};

export default Hero;