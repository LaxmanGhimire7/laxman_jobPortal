import {
  MapPin,
  DollarSign,
  ArrowLeft,
  Building2,
  Clock,
  Users,
  Calendar,
  Award,
  CheckCircle,
  ChevronRight,
  Eye,
  Share2
} from "lucide-react";
import { CATEGORIES, JOB_TYPES } from "../../utils/data";
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";

const JobPostingPreview = ({ formData, setIsPreview }) => {
  const { user } = useAuth();
  const currencies = [{ value: "usd", label: "$" }];

  // Format salary range with proper formatting
  const formatSalary = (min, max) => {
    return `${min.toLocaleString()} - ${max.toLocaleString()}`;
  };

  // Calculate days since posting (for demo purposes)
  const daysSincePosted = 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg md:text-xl font-bold text-white flex items-center">
                <Eye className="h-5 w-5 mr-2" />
                Job Preview
              </h2>
              <div className="flex items-center space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 text-white/80 hover:text-white bg-white/10 rounded-lg backdrop-blur-sm transition-colors"
                >
                  <Share2 className="h-4 w-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsPreview(false)}
                  className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-white/20 hover:bg-white/30 border border-white/30 rounded-xl transition-all duration-300 backdrop-blur-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Edit</span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="p-6">
            {/* Job Header */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-6 pb-6 border-b border-gray-200">
              <div className="flex-1">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                  {formData.jobTitle}
                </h1>

                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center text-gray-700">
                    <Building2 className="h-4 w-4 mr-1.5 text-blue-500" />
                    <span className="text-sm font-medium">{user?.companyName || "Company"}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-700">
                    <MapPin className="h-4 w-4 mr-1.5 text-blue-500" />
                    <span className="text-sm font-medium">
                      {formData.isRemote ? "Remote" : formData.location}
                      {formData.isRemote && formData.location && (
                        <span className="text-gray-500"> • {formData.location}</span>
                      )}
                    </span>
                  </div>
                  
                  <div className="flex items-center text-gray-700">
                    <Clock className="h-4 w-4 mr-1.5 text-blue-500" />
                    <span className="text-sm font-medium">
                      {JOB_TYPES.find((j) => j.value === formData.jobType)?.label}
                    </span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">
                    {
                      CATEGORIES.find((c) => c.value === formData.category)
                        ?.label
                    }
                  </span>
                  <span className="px-3 py-1.5 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full border border-purple-200">
                    {formData.experienceLevel || "Not specified"}
                  </span>
                  <div className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border border-gray-200">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>
                      {daysSincePosted === 1 
                        ? "Posted today" 
                        : `Posted ${daysSincePosted} days ago`
                      }
                    </span>
                  </div>
                </div>
              </div>

              {user?.companyLogo ? (
                <img
                  src={user.companyLogo}
                  alt="Company Logo"
                  className="mt-4 lg:mt-0 h-16 w-16 lg:h-20 lg:w-20 object-cover rounded-xl border-2 border-white shadow-lg"
                />
              ) : (
                <div className="mt-4 lg:mt-0 h-16 w-16 lg:h-20 lg:w-20 bg-gray-100 border-2 border-gray-200 rounded-xl flex items-center justify-center shadow-lg">
                  <Building2 className="h-8 w-8 text-gray-400" />
                </div>
              )}
            </div>

            {/* Salary section */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-6 rounded-2xl mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center">
                  <div className="p-3 bg-blue-600 rounded-xl mr-4">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-1">
                      Compensation
                    </h3>
                    <div className="text-xl font-bold text-gray-900">
                      {
                        currencies.find(
                          (c) => c.value === formData.currency
                        )?.label
                      }
                      {formatSalary(formData.salaryMin, formData.salaryMax)}
                      <span className="text-sm text-gray-600 font-normal ml-1">
                        /year
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center text-blue-700 bg-blue-100 px-4 py-2 rounded-full">
                  <Award className="h-4 w-4 mr-1.5" />
                  <span className="text-sm font-medium">Competitive Salary</span>
                </div>
              </div>
            </div>

            {/* Job Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Job Type
                </h4>
                <p className="text-gray-700">
                  {JOB_TYPES.find((j) => j.value === formData.jobType)?.label}
                </p>
              </div>
              
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <MapPin className="h-5 w-5 text-blue-500 mr-2" />
                  Location
                </h4>
                <p className="text-gray-700">
                  {formData.isRemote ? "Remote" : formData.location}
                  {formData.isRemote && formData.location && (
                    <span className="text-gray-600"> ({formData.location})</span>
                  )}
                </p>
              </div>
              
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Users className="h-5 w-5 text-purple-500 mr-2" />
                  Experience Level
                </h4>
                <p className="text-gray-700">
                  {formData.experienceLevel || "Not specified"}
                </p>
              </div>
              
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Calendar className="h-5 w-5 text-orange-500 mr-2" />
                  Category
                </h4>
                <p className="text-gray-700">
                  {CATEGORIES.find((c) => c.value === formData.category)?.label}
                </p>
              </div>
            </div>

            {/* Job Description */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <div className="w-2 h-6 bg-blue-500 rounded-full mr-3"></div>
                About This Role
              </h3>
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {formData.description || "No description provided."}
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <div className="w-2 h-6 bg-purple-500 rounded-full mr-3"></div>
                What We're Looking For
              </h3>
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {formData.requirements || "No requirements specified."}
                </div>
              </div>
            </div>

            {/* Benefits (if any) */}
            {formData.benefits && (
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-2 h-6 bg-green-500 rounded-full mr-3"></div>
                  Benefits & Perks
                </h3>
                <div className="bg-white border border-gray-200 rounded-2xl p-6">
                  <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {formData.benefits}
                  </div>
                </div>
              </div>
            )}

            {/* Call to Action */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-center"
            >
              <h3 className="text-white text-xl font-bold mb-3">Ready to Publish This Job?</h3>
              <p className="text-blue-100 mb-4">Review all details and publish when you're ready</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => setIsPreview(false)}
                  className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
                >
                  Edit Details
                </button>
                <button className="px-6 py-3 bg-blue-800 text-white font-semibold rounded-xl hover:bg-blue-900 transition-colors flex items-center justify-center">
                  Publish Job
                  <ChevronRight className="h-5 w-5 ml-1" />
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default JobPostingPreview;