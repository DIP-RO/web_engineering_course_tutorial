'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Book, Code, Zap, Users, Award, ArrowRight, Check } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Hands-on Learning",
      description: "Learn by doing with interactive code examples and live previews"
    },
    {
      icon: <Book className="w-8 h-8" />,
      title: "Comprehensive Content",
      description: "Complete coverage of HTML, CSS, and PHP fundamentals"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Beginner Friendly",
      description: "Step-by-step tutorials designed for university students"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Instructors",
      description: "Learn from experienced web development professionals"
    }
  ];

  const learningOutcomes = [
    "Build complete web pages using HTML5 semantic tags",
    "Style beautiful responsive websites with CSS3",
    "Create dynamic web applications using PHP",
    "Understand web development best practices",
    "Build forms and handle user input",
    "Deploy your first web project"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-primary-900 dark:via-primary-800 dark:to-slate-900 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-semibold mb-4">
                🎓 University Web Engineering Course
              </span>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Welcome to <span className="text-yellow-300">Web Engineering Lab</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Learn HTML, CSS & PHP from Scratch
            </p>
            
            <p className="text-lg mb-10 text-blue-50 max-w-2xl mx-auto">
              Master the fundamentals of web development with interactive tutorials, 
              live code examples, and hands-on projects designed for students.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/course-outline">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-primary-700 rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center gap-2"
                >
                  Start Learning
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              
              <Link href="#overview">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-lg font-semibold text-lg hover:bg-white/20 transition-all"
                >
                  Learn More
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-300/20 rounded-full blur-xl" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-300/20 rounded-full blur-xl" />
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Why Choose Our Course?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Everything you need to start your web development journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="text-primary-600 dark:text-primary-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Overview Section */}
      <section id="overview" className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
                Complete Course Overview
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                This comprehensive course covers all the essential technologies for modern web development.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                  <div className="bg-primary-600 text-white rounded-full p-2 mt-1">
                    <span className="text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">HTML Fundamentals</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Master all essential HTML tags, semantic elements, forms, and page structure
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                  <div className="bg-primary-600 text-white rounded-full p-2 mt-1">
                    <span className="text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">CSS Fundamentals</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Learn styling, layouts, flexbox, responsive design, and create beautiful UIs
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                  <div className="bg-primary-600 text-white rounded-full p-2 mt-1">
                    <span className="text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">PHP Basics</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Build dynamic websites with PHP, handle forms, and understand server-side programming
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary-500 to-primary-700 p-8 rounded-2xl shadow-2xl text-white"
            >
              <h3 className="text-2xl font-bold mb-6">What You&apos;ll Learn</h3>
              <ul className="space-y-3">
                {learningOutcomes.map((outcome, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <Award className="w-16 h-16 text-primary-600 dark:text-primary-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
              Learn from Expert Instructors
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Our courses are designed and taught by experienced web developers and university professors 
              who are passionate about teaching. Get guidance from professionals who understand both 
              academic requirements and industry standards.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">10+</div>
                <div className="text-gray-600 dark:text-gray-300">Years Experience</div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">500+</div>
                <div className="text-gray-600 dark:text-gray-300">Students Taught</div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">100%</div>
                <div className="text-gray-600 dark:text-gray-300">Satisfaction Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Web Development Journey?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Join hundreds of students who have already started learning web development with us.
            </p>
            <Link href="/course-outline">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-white text-primary-700 rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2"
              >
                View Course Outline
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
