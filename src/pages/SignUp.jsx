import React, { useState } from "react";
import CustomButton from "../components/common/CustomButton";
import CustomFormInput from "../components/common/inputs/CustomFormInput";
import { useCreateUserMutation } from "../services/api";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [TriggerCreateUser] = useCreateUserMutation()

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const navigate = useNavigate();


const handleSubmit = async (e) =>{
  e.preventDefault();
  console.log({name,email,password});
  try {
      await TriggerCreateUser({username : name,email,password}).unwrap();
      navigate("/login");    
  } catch (error) {
    console.error("Failed to create user:", error);
  }
}

  
  return (
    <>
      <div className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT IMAGE (Hidden on mobile) */}
        <div
          className="hidden lg:block bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1170&auto=format&fit=crop')",
          }}
        ></div>

        {/* RIGHT FORM */}
        <div className="flex items-center justify-center py-10 px-6">
          <div className="w-full max-w-md">
            {/* Headings */}
            <h2 className="text-4xl font-bold text-left  text-black mb-8">
              Create an Account
            </h2>

            <p className="text-left text-black mb-6">
              Enter your details below
            </p>
            {/* FORM */}
            <form className="flex flex-col gap-5 text-black" onSubmit={handleSubmit}>
              <CustomFormInput
                type={"text"}
                placeholder={"Name"}
                name="name"
                icon={false}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                required
              />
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
                buttonText={"Create Account"}
                type="submit"
                variant={"danger"}
              />
              <CustomButton
                buttonText={"Sign up with Google"}
                type="submit"
                variant={"secondary"}
                onClick={() => alert("sign up with google successfully")}
              />
               <div className="flex justify-center items-center gap-2 mt-4">
                <p className="text-center text-gray-600">
                  Already have an account?
                </p>
                <div>
                  <CustomButton
                    buttonText={"Login"}
                    type="submit"
                    variant={"textDanger"}
                    className="!py-0 !px-1"
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
