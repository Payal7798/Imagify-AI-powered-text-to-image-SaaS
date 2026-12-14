import React, { useContext, useEffect } from "react";
import { assets, plans } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const BuyCredit = () => {
  const { user, backendUrl, loadCreditsData, token, setShowLogin } =
    useContext(AppContext);
  const navigate = useNavigate();


  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const initPay = async (order, planId) => {
    if (!window.Razorpay) {
      toast.error("Razorpay SDK failed to load. Please refresh.");
      return;
    }

    const razorKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
    if (!razorKey) {
      toast.error("Razorpay Key not found in .env file");
      console.error("❌ Missing VITE_RAZORPAY_KEY_ID in .env");
      return;
    }

    console.log("Using Razorpay key:", razorKey);

    const options = {
      key: razorKey,
      amount: order.amount,
      currency: order.currency,
      name: "Imagify",
      description: `${planId} Plan Purchase`,
      order_id: order.id,
      handler: async function (response) {
        console.log("Razorpay payment success:", response);
        toast.success("Payment Successful!");
        await loadCreditsData();
        navigate("/");
      },
      prefill: {
        name: user?.name || "Guest",
        email: user?.email || "",
      },
      theme: { color: "#121212" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const paymentRazorpay = async (planId) => {
    try {
      if (!user) {
        setShowLogin(true);
        return;
      }

      const { data } = await axios.post(
        `${backendUrl}/api/user/pay-razor`,
        { userId: user._id, planId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log(" /pay-razor response:", data);

      if (data.success && data.order) {
        initPay(data.order, planId);
      } else {
        toast.error(data.message || "Payment creation failed");
      }
    } catch (error) {
      console.error(error);
      toast.error("Payment request failed");
    }
  };

  return (
    <motion.div
      className="min-h-[80vh] text-center pt-14 mb-10"
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <button className="border border-gray-400 px-10 py-2 rounded-full mb-6">
        Our Plans
      </button>

      <h1 className="text-center text-3xl font-medium mb-6 sm:mb-10">
        Choose the plan
      </h1>

      <div className="flex flex-wrap justify-center gap-6 text-left">
        {plans.map((item, index) => (
          <div
            key={index}
            className="bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all"
          >
            <img width={40} src={assets.logo_icon} alt="" />
            <p className="mt-3 mb-1 font-semibold">{item.id}</p>
            <p className="text-sm">{item.desc}</p>
            <p className="mt-6">
              <span className="text-3xl font-medium">${item.price}</span> /{" "}
              {item.credits} Credits
            </p>
            <button
              onClick={() => paymentRazorpay(item.id)}
              className="w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-52"
            >
              {user ? "Purchase" : "Get Started"}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default BuyCredit;
