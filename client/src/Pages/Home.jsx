import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import AuthModel from "../component/AuthModel";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  BsRobot,
  BsMic,
  BsBarChart,
  BsClock,
  BsFileEarmarkText,
} from "react-icons/bs";
import { HiSparkles } from "react-icons/hi";
import hrImg from "../assets/HR.png";
import techImg from "../assets/tech.png";
import confidenceImg from "../assets/confi.png";
import creditImg from "../assets/credit.png";
import evalImg from "../assets/ai-ans.png";
import resumeImg from "../assets/resume.png";
import pdfImg from "../assets/pdf.png";
import analyticsImg from "../assets/history.png";
function Home() {
  const { userData } = useSelector((state) => state.user);
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();
  const features = [
    {
      icon: <BsRobot size={28} />,
      title: "AI Generated Questions",
      desc: "Practice interviews generated according to your selected role and experience.",
    },
    {
      icon: <BsMic size={28} />,
      title: "Voice Interview",
      desc: "Speak naturally with the AI interviewer for a realistic interview experience.",
    },
    {
      icon: <BsBarChart size={28} />,
      title: "Performance Analysis",
      desc: "Receive detailed scores, strengths and improvement suggestions instantly.",
    },
    {
      icon: <BsFileEarmarkText size={28} />,
      title: "PDF Report",
      desc: "Download a complete interview report after every session.",
    },
    {
      icon: <BsClock size={28} />,
      title: "Timed Interviews",
      desc: "Practice under interview-like time pressure.",
    },
    {
      icon: <HiSparkles size={28} />,
      title: "Resume Based Questions",
      desc: "Upload your resume and receive personalized interview questions.",
    },
  ];

  const steps = [
    {
      title: "Choose Role",
      desc: "Select your job role, experience and interview type.",
    },
    {
      title: "Start Interview",
      desc: "Answer AI generated questions using your microphone.",
    },
    {
      title: "Get Report",
      desc: "Review feedback, scores and improvement tips.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6">
              <HiSparkles />
              <span className="text-sm font-medium">
                AI Powered Interview Platform
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Crack Your Dream Job With
              <span className="text-green-600 block mt-2">
                AI Mock Interviews
              </span>
            </h1>
            <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
              Practice real interview questions, improve communication,
              receive instant AI feedback and build confidence before your
              next interview.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              <button
                onClick={() => {
                  if (!userData) {
                    setShowAuth(true);
                    return;
                  }
                  navigate("/interview");
                }}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition"
              >
                Start Interview
              </button>
              <button
                onClick={() => {
                  if (!userData) {
                    setShowAuth(true);
                    return;
                  }
                  navigate("/history");
                }}
                className="border border-gray-300 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition"
              >
                View History
              </button>
            </div>
          </motion.div>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold text-center mb-12">
            Platform Features
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-8 border"
              >
                <div className="text-green-600 mb-5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-7">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold text-center mb-12">
            AI Capabilities
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                img: evalImg,
                title: "AI Answer Evaluation",
                desc: "Get detailed feedback on technical knowledge, communication skills and confidence."
              },
              {
                img: resumeImg,
                title: "Resume Based Interview",
                desc: "Generate personalized interview questions from your uploaded resume."
              },
              {
                img: pdfImg,
                title: "Download PDF Report",
                desc: "Download complete interview reports with scores and suggestions."
              },
              {
                img: analyticsImg,
                title: "Performance Analytics",
                desc: "Monitor your interview history and improve over time."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow border p-6 flex flex-col md:flex-row items-center gap-6"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-36 h-36 object-contain"
                />
                <div>
                  <h3 className="text-xl font-semibold mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold text-center mb-12">
            Interview Modes
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                img: hrImg,
                title: "HR Interview",
                desc: "Behavioral and communication interview with realistic HR questions."
              },
              {
                img: techImg,
                title: "Technical Interview",
                desc: "Role specific technical interview generated by AI."
              },
              {
                img: confidenceImg,
                title: "Confidence Analysis",
                desc: "Track confidence and speaking quality during interviews."
              },
              {
                img: creditImg,
                title: "Credits System",
                desc: "Earn and use interview credits for premium interview sessions."
              }
            ].map((mode, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow border p-6 flex items-center justify-between"
              >
                <div className="pr-5">
                  <h3 className="text-xl font-semibold mb-3">
                    {mode.title}
                  </h3>
                  <p className="text-gray-600">
                    {mode.desc}
                  </p>
                </div>
                <img
                  src={mode.img}
                  alt={mode.title}
                  className="w-32 h-32 object-contain"
                />
              </motion.div>
            ))}
          </div>
        </section>
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-14">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-2xl p-8 text-center shadow-sm"
                >
                  <div className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center mx-auto text-2xl font-bold">
                    {index + 1}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-gray-600">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="bg-green-600 rounded-3xl text-white text-center py-16 px-8">
            <h2 className="text-4xl font-bold mb-5">
              Ready to Ace Your Interview?
            </h2>
            <p className="max-w-2xl mx-auto text-green-100 mb-8">
              Practice unlimited AI-powered mock interviews, receive instant
              feedback and build confidence before your next placement or job interview.
            </p>
            <button
              onClick={() => {
                if (!userData) {
                  setShowAuth(true);
                  return;
                }
                navigate("/interview");
              }}
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Start Interview
            </button>
          </div>
        </section>
      </main>
      {showAuth && (
        <AuthModel onClose={() => setShowAuth(false)} />
      )}
      <Footer />
    </div>
  );
}

export default Home;