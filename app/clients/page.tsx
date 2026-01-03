"use client";

import api from "@/lib/api";
import { FormEvent, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function Clients() {
  const { accessToken } = useAuth();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await api.post(
        "/api/sent-invite",
        {
          email,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      setIsLoading(false);
      setEmail("");
      toast.success("Sent invite successfully");
    } catch (err) {
      setEmail("");
      setIsLoading(false);
      toast.error("Error while sending invite");
    }
  };
  return (
    <div className="w-screen h-screen bg-slate-50">
      <div className="m-5 space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          Clients Overview
        </h1>
        <p className="text-lg text-slate-600/80 font-light leading-relaxed">
          Manage your documents, clients, and team all in one place
        </p>
      </div>

      {/* <div className="w-96 h-56 m-5 p-5 border-2 border-gray-200 rounded-2xl shadow-2xl">
        <form
          onSubmit={(e) => handleSubmit(e)}
          className="flex flex-col items-center justify-around w-full h-full"
        >
          <div className="flex flex-col w-full gap-2">
            <h1>Request Case Information</h1>
            <label htmlFor="email" className="font-black">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="john@example.com"
              className="w-full p-3 rounded-2xl border-2 border-primary"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button className="bg-primary text-white px-5 py-2 rounded-xl hover:cursor-pointer hover:bg-violet-500 ">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                sending...
              </>
            ) : (
              "Send Invite"
            )}
          </button>
        </form>
      </div> */}

      <div className="w-96 h-64 m-5 p-5 border-2 border-gray-200 rounded-2xl shadow-2xl bg-white">
        <form
          onSubmit={(e) => handleSubmit(e)}
          className="flex flex-col justify-between w-full h-full"
        >
          <div className="flex flex-col w-full gap-3">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-gray-800">
                Request Case Information
              </h1>
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="email" className="font-semibold text-gray-700">
                  Email Address
                </label>
                <span className="text-xs text-gray-500">Required</span>
              </div>
              <input
                id="email"
                type="email"
                placeholder="john@example.com"
                className="w-full p-3 rounded-xl border-2 border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <p className="text-xs text-gray-500">
                We'll send the case details to this email address
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-primary text-white px-5 py-3 rounded-xl font-medium hover:bg-violet-500 transition-colors duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              disabled={isLoading || !email}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending Invite...</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Send Invite</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
