"use client";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { useState, FormEvent } from "react";

type Role = "Member" | "Admin" | "Viewer";

interface AddTeamMemberCardProps {
  planName?: string;
  pricePerMonth?: number;
  currency?: string;
}

export default function AddTeamMemberCard({
  planName = "Pro Team",
  pricePerMonth = 0,
  currency = "$",
}: AddTeamMemberCardProps) {
  const { accessToken } = useAuth();
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const draftResponse = await api.post(
        "/api/employee/draft",
        {
          name,
          email,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      const employeeId = draftResponse.data?.employee?.id;
      const res = await api.post(
        "/api/stripe/checkout",
        {
          employeeId,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      if (!res.data.ok) throw new Error("Checkout failed");

      window.location.href = res.data.checkoutUrl;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={(e) => handleSubmit(e)}
      className="max-w-md rounded-xl border border-gray-200 bg-white shadow-sm"
    >
      {/* Header */}
      <div className="border-b px-6 py-4">
        <h2 className="text-lg font-semibold text-gray-900">Add Team Member</h2>
        <p className="mt-1 text-sm text-gray-500">
          Each team member requires an individual subscription.
        </p>
      </div>

      {/* Body */}
      <div className="space-y-5 px-6 py-5">
        <div>
          <label
            htmlFor="name"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Name
          </label>
          <input
            id="name"
            type="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="member"
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="member@company.com"
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        {/* Plan Summary */}
        <div className="rounded-lg bg-gray-50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Plan</span>
            <span className="text-sm font-semibold text-gray-900">
              {planName}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-gray-600">Price</span>
            <span className="text-sm font-medium text-gray-900">
              {currency}
              {pricePerMonth} / month
            </span>
          </div>

          <div className="mt-1 text-xs text-gray-500">
            Billed monthly per team member
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-end gap-3 border-t px-6 py-4">
        <button
          type="button"
          disabled={loading}
          className="cursor-pointer rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer rounded-md bg-violet-600 px-5 py-2 text-sm font-semibold text-white hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 disabled:opacity-50"
        >
          {loading ? "Redirecting to payment…" : "Add & Pay"}
        </button>
      </div>
    </form>
  );
}
