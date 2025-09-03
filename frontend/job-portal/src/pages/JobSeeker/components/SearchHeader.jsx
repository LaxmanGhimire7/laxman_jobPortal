import { MapPin, Search, Filter, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const SearchHeader = ({ filters, handleFilterChange, onSearch }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="backdrop-blur-xl rounded-2xl shadow-xl shadow-blue-100/50 border border-white/30 p-4 lg:p-8 mb-6 lg:mb-8 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200/30 rounded-full blur-xl"></div>
      <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-purple-200/30 rounded-full blur-xl"></div>
      
      <div className="flex flex-col gap-4 lg:gap-6 relative z-10">
        <div className="text-center lg:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 flex items-center justify-center lg:justify-start"
          >
            Find Your Dream Job
            <Sparkles className="ml-2 h-6 w-6 text-yellow-500" />
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-sm lg:text-base"
          >
            Discover opportunities that match your passion and skills
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 lg:gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 z-[1]" />
            <input
              type="text"
              placeholder="Job title, company, or keywords"
              className="w-full pl-12 pr-4 py-3 lg:py-3.5 border border-gray-200 rounded-xl lg:rounded-xl outline-0 text-base bg-white/70 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm"
              value={filters.keyword}
              onChange={(e) => handleFilterChange("keyword", e.target.value)}
            />
          </div>

          <div className="relative min-w-0 lg:min-w-[220px]">
            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 z-[1]" />
            <input
              type="text"
              placeholder="Location or Remote"
              className="w-full pl-12 pr-4 py-3 lg:py-3.5 border border-gray-200 rounded-xl lg:rounded-xl outline-0 text-base bg-white/70 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm"
              value={filters.location}
              onChange={(e) => handleFilterChange("location", e.target.value)}
            />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSearch}
            className="flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 lg:px-8 py-3 lg:py-3.5 rounded-xl lg:rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-semibold text-base shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Search className="mr-2 h-5 w-5" />
            Search Jobs
          </motion.button>
        </div>

        {/* Quick filters */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-2 justify-center lg:justify-start mt-2"
        >
          <span className="text-xs text-gray-500 font-medium flex items-center">
            <Filter className="h-3 w-3 mr-1" />
            Quick filters:
          </span>
          <button
            onClick={() => handleFilterChange("location", "Remote")}
            className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 px-2.5 py-1 rounded-full transition-colors"
          >
            Remote
          </button>
          <button
            onClick={() => handleFilterChange("type", "Full-time")}
            className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 px-2.5 py-1 rounded-full transition-colors"
          >
            Full-time
          </button>
          <button
            onClick={() => handleFilterChange("type", "Part-time")}
            className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 px-2.5 py-1 rounded-full transition-colors"
          >
            Part-time
          </button>
          <button
            onClick={() => handleFilterChange("type", "Contract")}
            className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 px-2.5 py-1 rounded-full transition-colors"
          >
            Contract
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SearchHeader;