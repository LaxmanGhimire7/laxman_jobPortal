import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Briefcase, Target, ArrowUp, Zap, BarChart3, Rocket } from 'lucide-react';
import React, { useRef } from 'react';

const Analytics = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      icon: Users,
      title: 'Active Users',
      value: '2.4M+',
      growth: '+15%',
      color: 'blue',
      description: 'Professionals actively seeking opportunities'
    },
    {
      icon: Briefcase,
      title: 'Jobs Posted',
      value: '150K+',
      growth: '+22%',
      color: 'purple',
      description: 'Quality positions from top companies'
    },
    {
      icon: Target,
      title: 'Successful Hires',
      value: '89K+',
      growth: '+18%',
      color: 'green',
      description: 'Successful career placements'
    },
    {
      icon: TrendingUp,
      title: 'Match Rate',
      value: '94%',
      growth: '+8%',
      color: 'orange',
      description: 'Candidate to position compatibility'
    }
  ];

  const colorMap = {
    blue: { bg: 'bg-blue-100', icon: 'text-blue-600', growth: 'text-blue-600', gradient: 'from-blue-500 to-blue-600' },
    purple: { bg: 'bg-purple-100', icon: 'text-purple-600', growth: 'text-purple-600', gradient: 'from-purple-500 to-purple-600' },
    green: { bg: 'bg-green-100', icon: 'text-green-600', growth: 'text-green-600', gradient: 'from-green-500 to-green-600' },
    orange: { bg: 'bg-orange-100', icon: 'text-orange-600', growth: 'text-orange-600', gradient: 'from-orange-500 to-orange-600' }
  };

  const Counter = ({ value, duration = 2000 }) => {
    const [count, setCount] = React.useState(0);
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true });

    React.useEffect(() => {
      if (!isInView) return;
      
      let start = 0;
      const end = parseInt(value.replace(/[^\d]/g, ''));
      const incrementTime = duration / end;
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) clearInterval(timer);
      }, incrementTime);
      
      return () => clearInterval(timer);
    }, [isInView, value, duration]);

    return <span ref={ref}>{value.includes('%') ? `${count}%` : `${count.toLocaleString()}+`}</span>;
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" ref={ref}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white text-blue-700 font-medium text-sm mb-6 shadow-sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            Platform Insights
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Real-Time
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2">
              Platform Analytics
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Data-driven insights that showcase the power of our platform in connecting talent with opportunities.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const color = colorMap[stat.color];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Hover effect overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${color.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${color.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className={`w-6 h-6 ${color.icon}`} />
                  </div>
                  <span className={`text-sm font-semibold ${color.growth} bg-opacity-20 px-2 py-1 rounded-full flex items-center`}>
                    <ArrowUp className="w-3 h-3 mr-1" />
                    {stat.growth}
                  </span>
                </div>
                
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  <Counter value={stat.value} duration={2000 + index * 500} />
                </h3>
                
                <p className="text-gray-600 font-medium mb-2">{stat.title}</p>
                <p className="text-sm text-gray-500">{stat.description}</p>
                
                {/* Animated progress bar */}
                <div className="mt-4 h-1 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: "100%" } : {}}
                    transition={{ delay: 0.5 + index * 0.1, duration: 1.5, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r ${color.gradient}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Fast Hiring</h3>
              <p className="text-blue-100">Average time to hire: 14 days</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Global Reach</h3>
              <p className="text-blue-100">Active in 50+ countries</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Satisfaction</h3>
              <p className="text-blue-100">98% user satisfaction rate</p>
            </div>
          </div>
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">Ready to join our growing community?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Create Account
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:border-blue-300 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Analytics;