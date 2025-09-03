import { Download, X, Mail, Phone, MapPin, Calendar, Building, User, ChevronDown } from "lucide-react";
import { useState } from "react";
import { getInitials } from "../../utils/helper";
import moment from "moment";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

import StatusBadge from "../StatusBadge";
const statusOptions = ["Applied", "In Review", "Rejected", "Accepted"];

const ApplicantProfilePreview = ({
  selectedApplicant,
  setSelectedApplicant,
  handleDownloadResume,
  handleClose,
}) => {
  const [currentStatus, setCurrentStatus] = useState(selectedApplicant.status);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  const onChangeStatus = async (e) => {
    const newStatus = e.target.value;
    setCurrentStatus(newStatus);
    setLoading(true);

    try {
      const response = await axiosInstance.put(
        API_PATHS.APPLICATIONS.UPDATE_STATUS(selectedApplicant._id),
        { status: newStatus }
      );

      if (response.status === 200) {
        // Update local state after successful update
        setSelectedApplicant({ ...selectedApplicant, status: newStatus });
        toast.success("Application status updated successfully");
      }
    } catch (err) {
      console.error("Error updating status:", err);
      // Optionally revert status if failed
      setCurrentStatus(selectedApplicant.status);
      toast.error("Failed to update status");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[rgba(0,0,0,0.3)] backdrop-blur-sm flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b border-gray-200 relative">
          <button
            onClick={() => handleClose()}
            className="absolute right-6 top-6 p-2 hover:bg-white/50 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
          
          <div className="flex items-center gap-4">
            {selectedApplicant.applicant.avatar ? (
              <img
                src={selectedApplicant.applicant.avatar}
                alt={selectedApplicant.applicant.name}
                className="h-16 w-16 rounded-full object-cover border-4 border-white shadow-md"
              />
            ) : (
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center border-4 border-white shadow-md">
                <span className="text-blue-600 font-semibold text-lg">
                  {getInitials(selectedApplicant.applicant.name)}
                </span>
              </div>
            )}
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {selectedApplicant.applicant.name}
              </h3>
              <p className="text-gray-600 flex items-center">
                <Mail className="h-4 w-4 mr-1" />
                {selectedApplicant.applicant.email}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex px-6">
            <button
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === "profile"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab("profile")}
            >
              Profile
            </button>
            <button
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === "application"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab("application")}
            >
              Application
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            {activeTab === "profile" ? (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                      <User className="h-4 w-4 mr-2 text-blue-500" />
                      Personal Info
                    </h4>
                    <div className="space-y-2">
                      {selectedApplicant.applicant.phone && (
                        <div className="flex items-center text-gray-700">
                          <Phone className="h-4 w-4 mr-2 text-gray-500" />
                          <span>{selectedApplicant.applicant.phone}</span>
                        </div>
                      )}
                      {selectedApplicant.applicant.location && (
                        <div className="flex items-center text-gray-700">
                          <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                          <span>{selectedApplicant.applicant.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                      <Building className="h-4 w-4 mr-2 text-blue-500" />
                      Applied Position
                    </h4>
                    <div className="space-y-2">
                      <p className="text-gray-700 font-medium">{selectedApplicant.job.title}</p>
                      <div className="flex items-center text-gray-600 text-sm">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{selectedApplicant.job.location}</span>
                      </div>
                      <div className="text-gray-600 text-sm">
                        {selectedApplicant.job.type}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-medium text-gray-900 mb-3">About</h4>
                  <p className="text-gray-700">
                    {selectedApplicant.applicant.bio || "No information provided."}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedApplicant.applicant.skills?.length > 0 ? (
                      selectedApplicant.applicant.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-600">No skills listed.</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="application"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Application Details</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Status:</span>
                      <StatusBadge status={currentStatus} />
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Applied Date:</span>
                      <span className="text-gray-900 flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {moment(selectedApplicant.createdAt)?.format("MMMM Do, YYYY")}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Cover Letter</h4>
                  <p className="text-gray-700">
                    {selectedApplicant.coverLetter || "No cover letter provided."}
                  </p>
                </div>

                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <h4 className="font-medium text-gray-900 mb-3">Manage Application</h4>
                  
                  <div className="mb-4">
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Change Status
                    </label>
                    <div className="relative">
                      <select
                        value={currentStatus}
                        onChange={onChangeStatus}
                        disabled={loading}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none pr-10"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <ChevronDown className="h-4 w-4" />
                      </div>
                    </div>
                    {loading && (
                      <p className="text-xs text-gray-500 mt-2 flex items-center">
                        <div className="animate-spin h-3 w-3 border border-blue-500 border-t-transparent rounded-full mr-1"></div>
                        Updating status...
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => handleDownloadResume(selectedApplicant.applicant.resume)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
                  >
                    <Download className="h-5 w-5" />
                    Download Resume
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ApplicantProfilePreview;