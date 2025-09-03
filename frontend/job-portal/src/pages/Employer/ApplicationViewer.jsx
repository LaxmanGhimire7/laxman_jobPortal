import { useState, useEffect, useMemo } from "react";
import {
  Users,
  Calendar,
  MapPin,
  Briefcase,
  Download,
  Eye,
  ArrowLeft,
  Loader,
  Filter,
  Search,
  ChevronDown,
  Mail,
  Phone,
  BookOpen,
  Award,
  ChevronUp,
  X
} from "lucide-react";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import { getInitials } from "../../utils/helper";

import DashboardLayout from "../../components/layout/DashboardLayout";
import StatusBadge from "../../components/StatusBadge";
import ApplicantProfilePreview from "../../components/Cards/ApplicantProfilePreview";
import { motion, AnimatePresence } from "framer-motion";

const ApplicationViewer = () => {
  const location = useLocation();
  const jobId = location.state?.jobId || null;
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [statusUpdating, setStatusUpdating] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [expandedJob, setExpandedJob] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Fetch applications for the job
  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(
        API_PATHS.APPLICATIONS.GET_ALL_APPLICATIONS(jobId)
      );
      setApplications(response.data);
    } catch (err) {
      console.error("Failed to fetch applications", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (jobId) fetchApplications();
    else navigate("/manage-jobs");
  }, [jobId]);

  // Filter applications based on search and status
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch = 
        app.applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.applicant.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = 
        statusFilter === "All" || app.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [applications, searchTerm, statusFilter]);

  // Group applications by job
  const groupedApplications = useMemo(() => {
    const filtered = filteredApplications.filter((app) => app.job.title?.toLowerCase());
    return filtered.reduce((acc, app) => {
      const jobId = app.job._id;
      if (!acc[jobId]) acc[jobId] = { job: app.job, applications: [] };
      acc[jobId].applications.push(app);
      return acc;
    }, {});
  }, [filteredApplications]);

  const handleDownloadResume = (resumeUrl) => {
    if (resumeUrl) window.open(resumeUrl, "_blank");
    else alert("Resume not available.");
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    if (!["In Review", "Accepted", "Rejected"].includes(newStatus)) return;

    try {
      setStatusUpdating(applicationId);
      await axiosInstance.put(
        API_PATHS.APPLICATIONS.UPDATE_STATUS(applicationId),
        { status: newStatus }
      );
      await fetchApplications();
      alert("Status updated & email sent successfully!");
    } catch (err) {
      console.error("Failed to update status", err);
      alert("Failed to update status. Try again.");
    } finally {
      setStatusUpdating(null);
    }
  };

  const toggleJobExpansion = (jobId) => {
    setExpandedJob(expandedJob === jobId ? null : jobId);
  };

  return (
    <DashboardLayout activeMenu="manage-jobs">
      {loading && (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
          <div className="text-center">
            <Loader className="animate-spin h-12 w-12 text-blue-600 mx-auto" />
            <p className="mt-4 text-gray-600">Loading applications...</p>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Header */}
        <div className="mb-8 px-4 sm:px-6 lg:px-8 pt-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ x: -5 }}
                  onClick={() => navigate("/manage-jobs")}
                  className="group flex items-center space-x-2 px-4 py-3 text-gray-700 hover:text-white bg-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 border border-gray-200 hover:border-transparent rounded-xl transition-all duration-300 shadow-lg shadow-gray-100 hover:shadow-xl"
                >
                  <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                  <span className="font-medium">Back to Jobs</span>
                </motion.button>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                    Applications Overview
                  </h1>
                  <p className="text-gray-600 mt-2">
                    Manage and review all job applications
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={fetchApplications}
                  className="flex items-center px-4 py-2.5 bg-white text-gray-700 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all"
                >
                  <Loader className="w-4 h-4 mr-2" />
                  Refresh
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats and Filters */}
        <div className="px-4 sm:px-6 lg:px-8 mb-8">
          <div className="max-w-7xl mx-auto">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100">
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 rounded-xl mr-4">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Applications</p>
                    <p className="text-2xl font-bold text-gray-900">{applications.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100">
                <div className="flex items-center">
                  <div className="p-3 bg-green-100 rounded-xl mr-4">
                    <BookOpen className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">In Review</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {applications.filter(app => app.status === "In Review").length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100">
                <div className="flex items-center">
                  <div className="p-3 bg-purple-100 rounded-xl mr-4">
                    <Award className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Accepted</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {applications.filter(app => app.status === "Accepted").length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100">
                <div className="flex items-center">
                  <div className="p-3 bg-orange-100 rounded-xl mr-4">
                    <X className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Rejected</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {applications.filter(app => app.status === "Rejected").length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8"
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Filter className="w-5 h-5 mr-2 text-blue-600" />
                    Filter Applications
                  </h2>
                  
                  <button 
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center text-sm text-gray-600 hover:text-gray-900"
                  >
                    {showFilters ? 'Hide Filters' : 'Show Filters'}
                    <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {showFilters && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Search */}
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Search className="h-4 w-4 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          placeholder="Search applicants..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="block w-full pl-10 pr-4 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50/50 placeholder-gray-400"
                        />
                      </div>

                      {/* Status Filter */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="block w-full px-4 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        >
                          <option value="All">All Status</option>
                          <option value="In Review">In Review</option>
                          <option value="Accepted">Accepted</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Applications List */}
        <div className="px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-7xl mx-auto">
            {Object.keys(groupedApplications).length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-md">
                <Users className="mx-auto h-24 w-24 text-gray-300" />
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  No applications available
                </h3>
                <p className="mt-2 text-gray-500">No applications found for this job.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {Object.values(groupedApplications).map(({ job, applications }) => (
                  <motion.div 
                    key={job._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden"
                  >
                    {/* Job Header */}
                    <div 
                      className="px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 cursor-pointer"
                      onClick={() => toggleJobExpansion(job._id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h2 className="text-lg font-semibold text-white">{job.title}</h2>
                          <div className="flex flex-wrap items-center gap-4 mt-2 text-blue-100">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              <span className="text-sm">{job.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-4 w-4" />
                              <span className="text-sm">{job.type}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-sm">{job.category}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                            <span className="text-sm text-white font-medium">
                              {applications.length} Application{applications.length !== 1 ? "s" : ""}
                            </span>
                          </div>
                          <ChevronDown 
                            className={`h-5 w-5 text-white transition-transform ${expandedJob === job._id ? 'rotate-180' : ''}`} 
                          />
                        </div>
                      </div>
                    </div>

                    <AnimatePresence>
                      {expandedJob === job._id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="p-6 space-y-4"
                        >
                          {applications.map((application) => (
                            <motion.div
                              key={application._id}
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="flex flex-col md:flex-row md:items-center justify-between p-5 border border-gray-200 rounded-xl hover:shadow-md transition-all"
                            >
                              <div className="flex items-center gap-4">
                                {/* Avatar */}
                                <div className="flex-shrink-0">
                                  {application.applicant.avatar ? (
                                    <img
                                      src={application.applicant.avatar}
                                      alt={application.applicant.name}
                                      className="h-14 w-14 rounded-full object-cover border-2 border-white shadow-md"
                                    />
                                  ) : (
                                    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center border-2 border-white shadow-md">
                                      <span className="text-blue-600 font-semibold text-lg">
                                        {getInitials(application.applicant.name)}
                                      </span>
                                    </div>
                                  )}
                                </div>

                                {/* Applicant Info */}
                                <div className="min-w-0 flex-1">
                                  <h3 className="font-semibold text-gray-900 text-lg">{application.applicant.name}</h3>
                                  <div className="flex flex-wrap items-center gap-3 mt-2">
                                    <div className="flex items-center gap-1 text-gray-600 text-sm">
                                      <Mail className="h-4 w-4" />
                                      <span>{application.applicant.email}</span>
                                    </div>
                                    {application.applicant.phone && (
                                      <div className="flex items-center gap-1 text-gray-600 text-sm">
                                        <Phone className="h-4 w-4" />
                                        <span>{application.applicant.phone}</span>
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-1 mt-2 text-gray-500 text-sm">
                                    <Calendar className="h-4 w-4" />
                                    <span>Applied {moment(application.createdAt)?.format("Do MMM YYYY")}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Actions */}
                              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-4 md:mt-0">
                                <StatusBadge status={application.status} />

                                <select
                                  className="px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  value={application.status}
                                  disabled={statusUpdating === application._id}
                                  onChange={(e) => handleStatusChange(application._id, e.target.value)}
                                >
                                  {["In Review", "Accepted", "Rejected"].map((status) => (
                                    <option key={status} value={status}>
                                      {status}
                                    </option>
                                  ))}
                                </select>

                                <div className="flex items-center gap-2">
                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleDownloadResume(application.applicant.resume)}
                                    className="inline-flex items-center gap-2 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                                  >
                                    <Download className="h-4 w-4" />
                                    Resume
                                  </motion.button>

                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedApplicant(application)}
                                    className="inline-flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
                                  >
                                    <Eye className="h-4 w-4" />
                                    Profile
                                  </motion.button>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Applicant Profile Modal */}
        {selectedApplicant && (
          <ApplicantProfilePreview
            selectedApplicant={selectedApplicant}
            setSelectedApplicant={setSelectedApplicant}
            handleDownloadResume={handleDownloadResume}
            handleClose={() => {
              setSelectedApplicant(null);
              fetchApplications();
            }}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default ApplicationViewer;