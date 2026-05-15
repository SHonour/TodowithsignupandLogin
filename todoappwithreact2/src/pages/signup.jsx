import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";


function Register () {
     const [name, setName] = useState("");
     const [email, setEmail] = useState("");
     const [password, setPassword] = useState("");
     const navigate = useNavigate();


    async function signUp(e) {
    e.preventDefault();

    if (!name || !email || !password) {
          toast.dismiss();
          toast.error("Please fill in all fields");
          return;
        }

    const loading = toast.loading("Creating account...");

    try {
      const response = await axios.post(
        "https://global-be.onrender.com/api/tasks/auth/register",
        {
          name,
          email,
          password,
        },
      );

      console.log(response.data);
      console.log(response.data.message);
      console.log(response.status);

      toast.dismiss(loading);
      toast.success(response.data?.message || "Account Created Sucessfully");

      if (response.status === 201) {
        setPassword("");
        setEmail("");
        navigate("/login");
      }
    } catch (error) {
      toast.dismiss(loading);
      toast.error(error.response?.data?.message || "Sign up failed");
      console.log(error);
    }
  }

   return (
      <>

        <div className="h-screen flex items-center justify-center bg-[#FFFFFF]">
          <div className="bg-white w-129.5 rounded-xl flex flex-col items-center shadow-[3px_-1px_11.1px_0px_#00000040]">
            <div className="w-61.5 h-15 flex items-center bg-[#F7F7F7] rounded-lg gap-12.5 mt-11 pr-1.75">
              <button
                onClick={() => navigate("/login")}
                className="font-regular text-[20px] text-[#A8A6A6] ml-8 hover:cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/")}
                className="font-regular text-[20px]  bg-[#FFFFFF] rounded-lg  font-regular w-27.75 h-12.5 hover:cursor-pointer"
              >
                Signup
              </button>
            </div>

            <form
              className="flex flex-col mt-5.75 items-center"
              onSubmit={signUp}
            >
              <div className="pl-6">
                <label className="text-[16px]">Full Name</label>
                <input
                  type="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-114.5 h-13.5 border rounded-md border-[#DEDEDE] mt-1.75 pl-2.5"
                />
              </div>

              <div className="mt-3.5 pl-6">
                <label className="text-[16px]">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-114.5 h-13.5 border rounded-md border-[#DEDEDE] mt-1.75 pl-2.5"
                />
              </div>

              <div className="mt-3.5 pl-6">
                <label className="text-[16px]">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-114.5 h-13.5 border rounded-md border-[#DEDEDE] mt-1.75 pl-2.5"
                />
              </div>

              <button
                className="mt-7 w-103.5 bg-[#333333] text-[#FFFFFF]  rounded-md hover:bg-gray-700 pt-4.5 pb-4.25 font-semibold hover:cursor-pointer mb-10.25"
                type="submit"
              >
                Register
              </button>
            </form>
          </div>
        </div>
      </>
    );
}

export default Register;


