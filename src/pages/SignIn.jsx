import React, { useState } from "react";
import CustomButton from "../components/common/CustomButton";
import CustomFormInput from "../components/common/inputs/CustomFormInput";
import { useLoginUserMutation } from "../services/api/index.js";
import { useNavigate } from "react-router-dom";
import { setCredentials } from "../services/store/slices/authSlice.js";
import { useDispatch } from "react-redux";
const SignIn = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loginUser] = useLoginUserMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await loginUser({ email, password }).unwrap();
      dispatch(
        setCredentials({
          user: data.userData,
        })
      );
      console.log("Login successful:", data.userData);
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Please check your credentials and try again.");
    }
  };
  return (
    <>
      <div className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left Image (Hidden on Mobile) */}
        <div
          className="hidden lg:block bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        ></div>

        {/* Right Form Section */}
        <div className="flex items-center justify-center py-10 px-6">
          <div className="w-full max-w-md">
            <h2 className="text-4xl font-bold text-left text-black mb-8">
              Login to Mocco Mart.
            </h2>

            <p className="text-left text-black mb-6">
              Enter your details below
            </p>

            {/* FORM */}
            <form
              className="flex flex-col gap-5 text-black"
              onSubmit={handleSubmit}
            >
              <CustomFormInput
                type={"email"}
                placeholder={"Email or Phone Number"}
                name="email"
                icon={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <CustomFormInput
                type="password"
                placeholder="Password"
                name="password"
                icon={false}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <CustomButton
                buttonText={"Login"}
                type="submit"
                variant={"danger"}
              />
              <CustomButton
                buttonText={"Forget Password?"}
                type="submit"
                variant={"textDanger"}
                onClick={() => alert("Forget Password successfully")}
              />
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
