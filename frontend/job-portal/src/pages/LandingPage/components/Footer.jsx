import { motion } from "framer-motion";
import { Briefcase, Heart, Mail, Phone, MapPin, Twitter, Linkedin, Github, ArrowRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    jobSeekers: [
      { name: "Browse Jobs", href: "/find-jobs" },
      { name: "Career Advice", href: "/career-advice" },
      { name: "Resume Builder", href: "/resume-builder" },
      { name: "Salary Calculator", href: "/salary-calculator" },
    ],
    employers: [
      { name: "Post a Job", href: "/employer-dashboard" },
      { name: "Browse Candidates", href: "/candidates" },
      { name: "Recruiting Solutions", href: "/recruiting-solutions" },
      { name: "Employer Resources", href: "/employer-resources" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Github, href: "https://github.com", label: "GitHub" },
  ];

  return (
    <footer className="relative bg-white font-medium text-gray-900 overflow-hidden border-t border-gray-200">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-30"></div>
      </div>
      
      <div className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand Column */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Code Art Web Technologies</h3>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                Connecting talented professionals with innovative companies worldwide. 
                Your career success is our mission.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <Mail className="w-4 h-4 text-blue-600" />
                  <span>support@jobportal.com</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>+977 1-1234567</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span>Tinkune, Kathmandu</span>
                </div>
              </div>
            </motion.div>

            {/* Job Seekers Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-6">For Job Seekers</h4>
              <ul className="space-y-3">
                {footerLinks.jobSeekers.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group text-sm"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Employers Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-6">For Employers</h4>
              <ul className="space-y-3">
                {footerLinks.employers.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group text-sm"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Company Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-6">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="text-gray-600 hover:text-blue-600 transition-colors flex items-center group text-sm"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Social Links */}
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-200 hover:shadow-md transition-all hover:border-blue-200"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5 text-gray-600 hover:text-blue-600 transition-colors" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-8"></div>

          {/* Copyright */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center pt-8"
          >
            <p className="text-sm text-gray-600 flex items-center justify-center">
              © {currentYear} JobPortal. All rights reserved.
              <span className="mx-2">•</span>
              Made with <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" /> by Laxman Ghimire
            </p>
            <p className="text-xs text-gray-500 mt-2">Happy Coding!</p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;