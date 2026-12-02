import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa";
import { motion } from "motion/react";
import { ServerUrl } from "../App";
function InterviewHistory() {
  const [interviews, setInterviews] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const getMyInterviews = async () => {
      try {
        const result = await axios.get(
          ServerUrl + "/api/interview/get-interview",
          { withCredentials: true }
        );
        setInterviews(result.data);
      } catch (error) {
        console.log(error);
      }
    };
    getMyInterviews();
  }, []);
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/")}
              className="w-11 h-11 rounded-full bg-white shadow border hover:bg-gray-100 transition flex items-center justify-center"
            >
              <FaArrowLeft />
            </button>
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                Interview History
              </h1>
              <p className="text-gray-500 mt-1">
                Review your previous AI interview sessions.
              </p>
            </div>

          </div>

          <div className="bg-white rounded-2xl shadow border px-8 py-5 text-center">

            <h2 className="text-3xl font-bold text-green-600">
              {interviews.length}
            </h2>

            <p className="text-gray-500 text-sm">
              Total Interviews
            </p>

          </div>

        </div>

        {/* Empty */}

        {interviews.length === 0 ? (

          <div className="bg-white rounded-3xl shadow border p-16 text-center">

            <h2 className="text-3xl font-bold mb-3">
              No Interviews Yet
            </h2>

            <p className="text-gray-500 mb-8">
              Start your first AI interview and your reports will appear here.
            </p>

            <button
              onClick={() => navigate("/interview")}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Start Interview
            </button>

          </div>

        ) : (

          <div className="space-y-6">

            {interviews.map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => navigate(`/report/${item._id}`)}
                className="bg-white rounded-2xl shadow border hover:shadow-xl cursor-pointer p-6"
              >

                <div className="flex flex-col lg:flex-row justify-between gap-6">

                  <div className="flex-1">

                    <h2 className="text-2xl font-bold text-gray-800">
                      {item.role}
                    </h2>

                    <div className="flex flex-wrap gap-3 mt-4">

                      <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm">
                        {item.mode}
                      </span>

                      <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm">
                        {item.experience}
                      </span>

                      <span
                        className={`px-4 py-1 rounded-full text-sm ${
                          item.status === "completed"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.status}
                      </span>

                    </div>

                    <p className="text-gray-400 mt-5">
                      {new Date(item.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>

                  </div>
<div className="flex items-center gap-6">

  <div className="w-24 h-24 rounded-full bg-green-50 border-4 border-green-500 flex flex-col items-center justify-center">
    <h2 className="text-3xl font-bold text-green-600">
      {item.finalScore || 0}
    </h2>
    <span className="text-xs text-gray-500">/10</span>
  </div>

  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition font-medium">
    View Report
  </button>

</div>

</div>

</motion.div>

))}

</div>

)}

{/* CTA */}

<div className="mt-16 bg-linear-to-r from-green-600 to-emerald-600 rounded-3xl p-10 text-center text-white">

  <h2 className="text-3xl md:text-4xl font-bold">
    Ready for Your Next Interview?
  </h2>

  <p className="mt-4 text-green-100 max-w-2xl mx-auto">
    Practice with our AI interviewer, improve your confidence and land your dream job.
  </p>

  <button
    onClick={() => navigate("/interview")}
    className="mt-8 bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-xl font-semibold transition"
  >
    Start New Interview
  </button>

</div>

</div>

</div>
);
}

export default InterviewHistory;