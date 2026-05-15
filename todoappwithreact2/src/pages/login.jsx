import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function login(e) {
    e.preventDefault();

    if (!email || !password) {
      toast.dismiss();
      toast.error("Input email and password");
      return;
    }

    const loading = toast.loading("Logging in...");

    try {
      const response = await axios.post(
        "https://global-be.onrender.com/api/tasks/auth/login",
        {
          email,
          password,
        },
      );

      toast.dismiss(loading);
      toast.success("Welcome back");
      console.log(response.data);
      console.log(response.status);
      if (response.status === 200) {

        const user = {
          name: response.data.user.name,
          email: response.data.user.email,
          token: response.data.token,
        };
          localStorage.setItem("userDetails", JSON.stringify(user));

        console.log(user);

         navigate("/todo");
      }
    } catch (error) {
      toast.dismiss(loading);
      toast.error(error.response?.data?.message || "Login failed!");
      console.log(error);
    }
  }
  return (
    <div className="h-screen flex items-center justify-center bg-[#FFFFFF]">
      <div className="bg-white w-129.5 rounded-xl flex flex-col items-center shadow-[3px_-1px_11.1px_0px_#00000040]">
        <div className="w-61.5 h-15 flex items-center bg-[#F7F7F7] rounded-lg gap-7.75 mt-11">
          <button
            onClick={() => navigate("/login")}
            className="font-regular text-[20px] rounded-lg  font-regular w-27.75 h-12.5 bg-[#FFFFFF] ml-1.75 hover:cursor-pointer"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/")}
            className="font-regular text-[20px] text-[#A8A6A6] hover:cursor-pointer mr-10"
          >
            Signup
          </button>
        </div>

        <form className="flex flex-col mt-5.75 items-center" onSubmit={login}>
          <div className="pl-6">
            <label className="text-[16px]">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-114.5 h-13.5 border rounded-md border-[#DEDEDE] mt-1.75 pl-2.5"
            />
          </div>

          <div className="mt-3.5 pl-6">
            <label className="text-[16px] ">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-114.5 h-13.5 border rounded-md border-[#DEDEDE] mt-1.75 pl-2.5"
            />
          </div>

          <button
            className="bg-[#333333] text-[#FFFFFF] w-103.5 rounded-md hover:bg-gray-700 pt-4.5 pb-4.25 mb-33.5 font-semibold mt-7 hover:cursor-pointer"
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
