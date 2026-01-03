"use client";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { useParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const Invite = () => {
  const params = useParams();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post(
        "/api/accept-invite",
        {
          token: params?.token,
          name,
          password,
        },
        { withCredentials: true }
      );
      setIsLogin(true);
      if (res) router.push("/form/1-140");
    } catch (err: any) {
      console.log(err);
    }
  };

  return (
    <div className="max-w-md h-screen min-w-2xl mx-auto flex justify-center items-center mt-10">
      <div className="border rounded-xl shadow-xl p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Complete Your Account Setup To Fill Form
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          Your email
          {/* <span className="font-medium">{"email"}</span>  */}
          is already linked to this invitation. You just need to set your name
          and password to continue.
        </p>

        <form className="space-y-4" onSubmit={(e) => handleSubmit(e)}>
          {/* Display Email (Read-only) */}
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={"email"}
              disabled
              className="w-full px-3 py-2 border rounded bg-gray-100 text-gray-500 cursor-not-allowed"
            /> */}
          <p className="text-xs text-gray-500 mt-1">
            Email is pre-set based on the invite link.
          </p>
          {/* </div> */}

          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-400"
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Create Password
            </label>
            <input
              type="password"
              placeholder="Create a password for login"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-400"
            />
          </div>

          {/* CTA Button */}
          <button
            type="submit"
            className="w-full bg-primary hover:bg-violet-500 hover:cursor-pointer text-white py-2 rounded font-medium transition"
          >
            Accept & Create Account
          </button>
        </form>
      </div>
    </div>
    // <WorkspaceForm />
  );
};

export default Invite;
