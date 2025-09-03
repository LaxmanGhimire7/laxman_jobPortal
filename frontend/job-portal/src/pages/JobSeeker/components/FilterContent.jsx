import {
  ChevronDown,
  ChevronUp,
  Briefcase,
  DollarSign,
  Folder,
  Filter,
  X
} from "lucide-react";
import { CATEGORIES, JOB_TYPES } from "../../../utils/data";
import SalaryRangeSlider from "../../../components/Input/SalaryRangeSlider";
import { motion, AnimatePresence } from "framer-motion";

const FilterSection = ({ title, icon: Icon, children, isExpanded, onToggle }) => (
  <div className="border-b border-gray-200 pb-4 mb-4 last:border-b-0">
    <button
      onClick={onToggle}
      className="flex items-center justify-between w-full text-left font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors group"
    >
      <div className="flex items-center">
        <Icon className="w-4 h-4 mr-2 text-blue-500 group-hover:text-blue-600" />
        <span>{title}</span>
      </div>
      {isExpanded ? (
        <ChevronUp className="w-4 h-4 text-gray-500 group-hover:text-blue-600" />
      ) : (
        <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-blue-600" />
      )}
    </button>
    <AnimatePresence>
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FilterContent = ({
  toggleSection,
  clearAllFilters,
  expandedSections,
  filters,
  handleFilterChange,
}) => {

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        <div className="flex items-center">
          <Filter className="w-5 h-5 text-blue-600 mr-2" />
          <h3 className="font-semibold text-gray-900 text-lg">Filters</h3>
        </div>
        <button
          onClick={clearAllFilters}
          className="flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          <X className="w-4 h-4 mr-1" />
          Clear All
        </button>
      </div>

      <FilterSection
        title="Job Type"
        icon={Briefcase}
        isExpanded={expandedSections?.jobType}
        onToggle={() => toggleSection("jobType")}
      >
        <div className="space-y-3 pl-6">
          {JOB_TYPES.map((type) => (
            <label key={type.value} className="flex items-center cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={filters?.type === type.value}
                  onChange={(e) =>
                    handleFilterChange("type", e.target.checked ? type.value : "")
                  }
                />
                <div className={`w-5 h-5 border rounded-md flex items-center justify-center transition-colors ${
                  filters?.type === type.value 
                    ? "bg-blue-600 border-blue-600" 
                    : "border-gray-300 group-hover:border-blue-400"
                }`}>
                  {filters?.type === type.value && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="ml-3 text-gray-700 font-medium transition-colors group-hover:text-blue-600">
                {type.value}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection
        title="Salary Range"
        icon={DollarSign}
        isExpanded={expandedSections.salary}
        onToggle={() => toggleSection("salary")}
      >
        <div className="pl-6 pt-2">
          <SalaryRangeSlider filters={filters} handleFilterChange={handleFilterChange} />
        </div>
      </FilterSection>

      <FilterSection
        title="Category"
        icon={Folder}
        isExpanded={expandedSections?.categories}
        onToggle={() => toggleSection("categories")}
      >
        <div className="space-y-3 pl-6">
          {CATEGORIES.map((type) => (
            <label key={type.value} className="flex items-center cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={filters?.category === type.value}
                  onChange={(e) =>
                    handleFilterChange("category", e.target.checked ? type.value : "")
                  }
                />
                <div className={`w-5 h-5 border rounded-md flex items-center justify-center transition-colors ${
                  filters?.category === type.value 
                    ? "bg-blue-600 border-blue-600" 
                    : "border-gray-300 group-hover:border-blue-400"
                }`}>
                  {filters?.category === type.value && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="ml-3 text-gray-700 font-medium transition-colors group-hover:text-blue-600">
                {type.value}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Active filters indicator */}
      {(filters?.type || filters?.category || (filters?.minSalary && filters?.maxSalary)) && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 pt-4 border-t border-gray-200"
        >
          <h4 className="text-sm font-medium text-gray-700 mb-2">Active Filters:</h4>
          <div className="flex flex-wrap gap-2">
            {filters?.type && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                Job Type: {filters.type}
                <button 
                  onClick={() => handleFilterChange("type", "")}
                  className="ml-1.5 text-blue-600 hover:text-blue-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters?.category && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                Category: {filters.category}
                <button 
                  onClick={() => handleFilterChange("category", "")}
                  className="ml-1.5 text-blue-600 hover:text-blue-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters?.minSalary && filters?.maxSalary && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                Salary: ${filters.minSalary} - ${filters.maxSalary}
                <button 
                  onClick={() => {
                    handleFilterChange("minSalary", "");
                    handleFilterChange("maxSalary", "");
                  }}
                  className="ml-1.5 text-blue-600 hover:text-blue-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default FilterContent;