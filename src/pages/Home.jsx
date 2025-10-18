import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get("http://localhost:3000/api/auth/home", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status !== 200) {
        navigate("/login");
      } else {
        console.log("User data:", response.data.user);
      }
    } catch (err) {
      navigate("/login");
      console.log(err);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  return <div className="text-3xl text-blue-500">Home</div>;
};

export default Home;
