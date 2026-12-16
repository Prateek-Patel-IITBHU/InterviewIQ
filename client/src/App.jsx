import React, { useEffect } from "react";
import axios from "axios";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import Home from "./Pages/Home";
import Auth from "./Pages/Auth";
import InterviewPage from "./Pages/InterviewPage";
import InterviewHistory from './Pages/InterviewHistory'
import { setUserData } from "./redux/userSlice";
import InterviewReport from './Pages/InterviewReport'
import Pricing from "./Pages/Pricing";
export const ServerUrl = "https://interviewiq-535k.onrender.com";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const getUser = async () => {
      try {
        const result = await axios.get(
          `${ServerUrl}/api/user/current-user`,
          {
            withCredentials: true,
          }
        );

        dispatch(setUserData(result.data));
        console.log(result.data);
      } catch (error) {
        console.log(error);
        dispatch(setUserData(null));
      }
    };
    getUser();
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/interview" element={<InterviewPage />} />
      <Route path="/history" element={<InterviewHistory />} />
      <Route path='/report/:id' element={<InterviewReport/>}/>
      <Route path='/pricing' element={<Pricing/>}/>
    </Routes>
  );
};

export default App;
