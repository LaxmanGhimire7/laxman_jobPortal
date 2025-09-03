import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Building2, Mail, Edit3, Upload, User, Award, Globe, Link, Users, Calendar, MapPin, Phone, Shield, CheckCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";
import uploadImage from "../../utils/uploadImage";
import DashboardLayout from "../../components/layout/DashboardLayout";
import EditProfileDetails from "./EditProfileDetails";

const EmployerProfilePage = () => {
  const { user, updateUser } = useAuth();

  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    avatar: user?.avatar || "",
    companyName: user?.companyName || "",
    companyDescription: user?.companyDescription || "",
    companyLogo: user?.companyLogo || "",
    companyWebsite: user?.companyWebsite || "",
    companySize: user?.companySize || "",
    companyIndustry: user?.companyIndustry || "",
    companyFounded: user?.companyFounded || "",
    companyLocation: user?.companyLocation || "",
    phone: user?.phone || "",
  });

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...profileData });
  const [uploading, setUploading] = useState({ avatar: false, logo: false });
  const [saving, setSaving] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageUpload = async (file, type) => {
    setUploading((prev) => ({ ...prev, [type]: true }));

    try {
      const imgUploadRes = await uploadImage(file);
      const imageUrl = imgUploadRes.imageUrl || "";

      // Update form data with new image URL
      const field = type === "avatar" ? "avatar" : "companyLogo";
      handleInputChange(field, imageUrl);
    } catch (error) {
      console.error("Image upload failed:", error);
    } finally {
      setUploading((prev) => ({ ...prev, [type]: false }));
    }
  };

  const handleImageChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      const field = type === "avatar" ? "avatar" : "companyLogo";
      handleInputChange(field, previewUrl);

      // Upload image
      handleImageUpload(file, type);
    }
  };

  const handleSave = async () => {
    setSaving(true);

    try {
      const response = await axiosInstance.put(
        API_PATHS.AUTH.UPDATE_PROFILE,
        formData
      );

      if (response.status === 200) {
        toast.success("Profile Details Updated Successfully!!");
        // Update profile data and exit edit mode
        setProfileData({ ...formData });
        updateUser({ ...formData });
        setEditMode(false);
      }
    } catch (error) {
      console.error("Profile update failed:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({ ...profileData });
    setEditMode(false);
  };

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user?.name || "",
        email: user?.email || "",
        avatar: user?.avatar || "",
        companyName: user?.companyName || "",
        companyDescription: user?.companyDescription || "",
        companyLogo: user?.companyLogo || "",
        companyWebsite: user?.companyWebsite || "",
        companySize: user?.companySize || "",
        companyIndustry: user?.companyIndustry || "",
        companyFounded: user?.companyFounded || "",
        companyLocation: user?.companyLocation || "",
        phone: user?.phone || "",
      });
    }

    return () => {};
  }, [user]);

  if (editMode) {
    return (
      <EditProfileDetails
        formData={formData}
        handleImageChange={handleImageChange}
        handleInputChange={handleInputChange}
        handleSave={handleSave}
        handleCancel={handleCancel}
        saving={saving}
        uploading={uploading}
      />
    );
  }

  return (
    <DashboardLayout activeMenu="company-profile">
      {user && (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <div>
                  <h1 className="text-2xl font-bold text-white">Employer Profile</h1>
                  <p className="text-blue-100 mt-1">Manage your company information and profile</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setEditMode(true)}
                  className="mt-4 sm:mt-0 bg-white/20 hover:bg-white/30 text-white px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center space-x-2 shadow-md"
                >
                  <Edit3 className="w-5 h-5" />
                  <span>Edit Profile</span>
                </motion.button>
              </div>

              {/* Profile Content */}
              <div className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Personal Information */}
                  <div className="lg:col-span-1">
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100"
                    >
                      <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
                        <User className="w-5 h-5 mr-2 text-blue-600" />
                        Personal Information
                      </h2>

                      {/* Avatar and Name */}
                      <div className="flex flex-col items-center text-center">
                        <div className="relative mb-4">
                          <img
                            src={profileData.avatar || "/default-avatar.png"}
                            alt="Avatar"
                            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                          />
                          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                            <Shield className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{profileData.name}</h3>
                        <div className="flex items-center justify-center text-sm text-gray-600 mt-2">
                          <Mail className="w-4 h-4 mr-2" />
                          <span>{profileData.email}</span>
                        </div>
                        {profileData.phone && (
                          <div className="flex items-center justify-center text-sm text-gray-600 mt-1">
                            <Phone className="w-4 h-4 mr-2" />
                            <span>{profileData.phone}</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </div>

                  {/* Company Information */}
                  <div className="lg:col-span-2">
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
                    >
                      <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
                        <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                        Company Information
                      </h2>

                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Company Logo */}
                        <div className="flex-shrink-0">
                          <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center p-4 shadow-md">
                            <img
                              src={profileData.companyLogo || "/default-company.png"}
                              alt="Company Logo"
                              className="w-full h-full object-contain"
                            />
                          </div>
                        </div>

                        {/* Company Details */}
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{profileData.companyName}</h3>
                          
                          {profileData.companyWebsite && (
                            <div className="flex items-center text-sm text-blue-600 mb-3">
                              <Globe className="w-4 h-4 mr-2" />
                              <a 
                                href={profileData.companyWebsite} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="hover:underline"
                              >
                                {profileData.companyWebsite}
                              </a>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                            {profileData.companyLocation && (
                              <div className="flex items-center text-sm text-gray-600">
                                <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                                <span>{profileData.companyLocation}</span>
                              </div>
                            )}
                            
                            {profileData.companySize && (
                              <div className="flex items-center text-sm text-gray-600">
                                <Users className="w-4 h-4 mr-2 text-gray-400" />
                                <span>{profileData.companySize} employees</span>
                              </div>
                            )}
                            
                            {profileData.companyIndustry && (
                              <div className="flex items-center text-sm text-gray-600">
                                <Award className="w-4 h-4 mr-2 text-gray-400" />
                                <span>{profileData.companyIndustry}</span>
                              </div>
                            )}
                            
                            {profileData.companyFounded && (
                              <div className="flex items-center text-sm text-gray-600">
                                <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                                <span>Est. {profileData.companyFounded}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Company Description */}
                      {profileData.companyDescription && (
                        <div className="mt-6">
                          <h3 className="text-md font-semibold text-gray-800 mb-3">About Company</h3>
                          <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-100">
                            {profileData.companyDescription}
                          </p>
                        </div>
                      )}
                    </motion.div>

                    {/* Stats Card */}
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
                    >
                      <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                        <div className="text-2xl font-bold text-blue-600">12</div>
                        <div className="text-sm text-gray-600 mt-1">Active Jobs</div>
                      </div>
                      <div className="bg-green-50 p-4 rounded-xl text-center border border-green-100">
                        <div className="text-2xl font-bold text-green-600">45</div>
                        <div className="text-sm text-gray-600 mt-1">Applications</div>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-xl text-center border border-purple-100">
                        <div className="text-2xl font-bold text-purple-600">8</div>
                        <div className="text-sm text-gray-600 mt-1">Interviews</div>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-xl text-center border border-orange-100">
                        <div className="text-2xl font-bold text-orange-600">5</div>
                        <div className="text-sm text-gray-600 mt-1">Hires</div>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Verification Status */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200"
                >
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">Verified Employer</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Your company profile has been verified and is visible to job seekers.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default EmployerProfilePage;