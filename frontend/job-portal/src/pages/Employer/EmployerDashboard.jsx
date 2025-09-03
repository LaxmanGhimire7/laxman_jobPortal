import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Briefcase,
  Users,
  Building2,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  FileText,
  Settings,
  Eye,
  Calendar,
  MapPin,
  DollarSign,
  ChevronRight,
  Sparkles
} from "lucide-react";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import DashboardLayout from "../../components/layout/DashboardLayout";
import LoadingSpinner from "../../components/LoadingSpinner";
import JobDashboardCard from "../../components/Cards/JobDashboardCard";
import ApplicantDashboardCard from "../../components/Cards/ApplicantDashboardCard";

const Card = ({ title, headerAction, subtitle, className, children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${className}`}
    >
      {(title || headerAction) && (
        <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100">
          <div>
            {title && (
              <h3 className="text-xl font-bold text-gray-900">{title}</h3>
            )}
            {subtitle && (
              <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
            )}
          </div>
          {headerAction}
        </div>
      )}
      <div className={title ? "p-6" : "p-6"}>{children}</div>
    </motion.div>
  );
};

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  color = "blue",
  isLoading = false
}) => {
  const colorClasses = {
    blue: {
      bg: "from-blue-500 to-blue-600",
      iconBg: "bg-blue-700",
      trendText: "text-blue-100"
    },
    green: {
      bg: "from-emerald-500 to-emerald-600",
      iconBg: "bg-emerald-700",
      trendText: "text-emerald-100"
    },
    purple: {
      bg: "from-violet-500 to-violet-600",
      iconBg: "bg-violet-700",
      trendText: "text-violet-100"
    },
    orange: {
      bg: "from-orange-500 to-orange-600",
      iconBg: "bg-orange-700",
      trendText: "text-orange-100"
    },
  };

  const colorSet = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`bg-gradient-to-br ${colorSet.bg} text-white rounded-2xl shadow-lg overflow-hidden`}
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm font-medium mb-2">{title}</p>
            {isLoading ? (
              <div className="h-8 w-20 bg-white/20 rounded-lg animate-pulse"></div>
            ) : (
              <p className="text-3xl font-bold">{value}</p>
            )}
            {trend && (
              <div className="flex items-center mt-3 text-sm">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className={`font-medium ${colorSet.trendText}`}>
                  {trendValue}
                </span>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-xl ${colorSet.iconBg} bg-opacity-20 backdrop-blur-sm`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </div>
      
      {/* Animated progress bar */}
      <div className="h-1 bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full bg-white/30"
        />
      </div>
    </motion.div>
  );
};

const EmployerDashboard = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const getDashboardOverView = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get(API_PATHS.DASHBOARD.OVERVIEW);
      if (response.status === 200) {
        setDashboardData(response.data);
      }
    } catch (error) {
      console.log("error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getDashboardOverView();
    return () => {};
  }, []);

  const quickActions = [
    {
      title: "Post New Job",
      icon: Plus,
      color: "bg-blue-100 text-blue-600",
      hoverColor: "hover:bg-blue-50",
      path: "/post-job",
      description: "Create a new job listing"
    },
    {
      title: "Review Applications",
      icon: Users,
      color: "bg-green-100 text-green-600",
      hoverColor: "hover:bg-green-50",
      path: "/manage-jobs",
      description: "View and manage applications"
    },
    {
      title: "Company Settings",
      icon: Building2,
      color: "bg-orange-100 text-orange-600",
      hoverColor: "hover:bg-orange-50",
      path: "/company-profile",
      description: "Update company information"
    },
    {
      title: "View Analytics",
      icon: BarChart3,
      color: "bg-purple-100 text-purple-600",
      hoverColor: "hover:bg-purple-50",
      path: "/analytics",
      description: "See detailed performance metrics"
    }
  ];

  return (
    <DashboardLayout activeMenu="employer-dashboard">
      {isLoading ? (
        <div className="flex justify-center items-center h-96">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
              <p className="text-gray-600 mt-2">
                Welcome back! Here's what's happening with your job posts and applications.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/post-job")}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Plus className="w-5 h-5" />
              <span>Post New Job</span>
            </motion.button>
          </motion.div>

          {/* Dashboard Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <StatCard
              title="Active Jobs"
              value={dashboardData?.counts?.totalActiveJobs || 0}
              icon={Briefcase}
              trend={true}
              trendValue={`${dashboardData?.counts?.trends?.activeJobs || 0}%`}
              color="blue"
              isLoading={isLoading}
            />

            <StatCard
              title="Total Applicants"
              value={dashboardData?.counts?.totalApplications || 0}
              icon={Users}
              trend={true}
              trendValue={`${
                dashboardData?.counts?.trends?.totalApplicants || 0
              }%`}
              color="green"
              isLoading={isLoading}
            />

            <StatCard
              title="Hired"
              value={dashboardData?.counts?.totalHired || 0}
              icon={CheckCircle2}
              trend={true}
              trendValue={`${dashboardData?.counts?.trends?.totalHired || 0}%`}
              color="purple"
              isLoading={isLoading}
            />

            <StatCard
              title="Interviewing"
              value={dashboardData?.counts?.totalInterviewing || 0}
              icon={FileText}
              trend={true}
              trendValue={`${dashboardData?.counts?.trends?.totalInterviewing || 0}%`}
              color="orange"
              isLoading={isLoading}
            />
          </motion.div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card
              title="Recent Job Posts"
              subtitle="Your latest job postings"
              headerAction={
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium"
                  onClick={() => navigate("/manage-jobs")}
                >
                  View all <ChevronRight className="w-4 h-4 ml-1" />
                </motion.button>
              }
            >
              <div className="space-y-4">
                {dashboardData?.data?.recentJobs?.slice(0, 3)?.map((job, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <JobDashboardCard job={job}/>
                  </motion.div>
                ))}
                
                {(!dashboardData?.data?.recentJobs || dashboardData.data.recentJobs.length === 0) && (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Briefcase className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500">No job posts yet</p>
                    <button 
                      onClick={() => navigate("/post-job")}
                      className="text-blue-600 hover:text-blue-700 font-medium mt-2"
                    >
                      Create your first job post
                    </button>
                  </div>
                )}
              </div>
            </Card>

            <Card
              title="Recent Applications"
              subtitle="Latest candidate applications"
              headerAction={
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium"
                  onClick={() => navigate("/manage-jobs")}
                >
                  View all <ChevronRight className="w-4 h-4 ml-1" />
                </motion.button>
              }
            >
              <div className="space-y-4">
                {dashboardData?.data?.recentApplications?.slice(0, 3)?.map((data, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ApplicantDashboardCard
                      applicant={data?.applicant || ""}
                      position={data?.job?.title || ""}
                      time={moment(data?.updatedAt).fromNow()}
                    />
                  </motion.div>
                ))}
                
                {(!dashboardData?.data?.recentApplications || dashboardData.data.recentApplications.length === 0) && (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500">No applications yet</p>
                    <p className="text-sm text-gray-500 mt-1">Applications will appear here</p>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card
            title="Quick Actions"
            subtitle="Common tasks to get you started"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`flex flex-col items-start p-5 rounded-xl border border-gray-200 ${action.hoverColor} hover:border-gray-300 transition-all duration-200 text-left group`}
                  onClick={() => navigate(action.path)}
                >
                  <div className={`p-3 rounded-lg ${action.color} mb-3 group-hover:scale-110 transition-transform`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <span className="font-semibold text-gray-900 mb-1">
                    {action.title}
                  </span>
                  <span className="text-sm text-gray-500">
                    {action.description}
                  </span>
                  <div className="mt-3 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                    <span className="text-sm">Get started</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </motion.button>
              ))}
            </div>
          </Card>

          {/* Performance Insights */}
          {dashboardData && (
            <Card
              title="Performance Insights"
              subtitle="Key metrics and trends"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 p-5 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">Application Rate</h4>
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">12.5%</p>
                  <p className="text-sm text-gray-500 mt-1">Higher than last month</p>
                </div>
                
                <div className="bg-green-50 p-5 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">Time to Hire</h4>
                    <Calendar className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">14 days</p>
                  <p className="text-sm text-gray-500 mt-1">Industry average: 21 days</p>
                </div>
                
                <div className="bg-purple-50 p-5 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">Candidate Quality</h4>
                    <Sparkles className="w-5 h-5 text-purple-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">8.7/10</p>
                  <p className="text-sm text-gray-500 mt-1">Based on your feedback</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}
    </DashboardLayout>
  );
};

export default EmployerDashboard;