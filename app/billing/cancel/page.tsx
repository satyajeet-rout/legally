"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import api from "@/lib/api";

export default function SuccessPage() {
  // const [status, setStatus] = useState("loading");
  // const [customerEmail, setCustomerEmail] = useState("");
  // const searchParams = useSearchParams();
  // const sessionId = searchParams.get("session_id");

  // useEffect(() => {
  //   if (sessionId) {
  //     fetchSessionStatus();
  //   }
  // }, [sessionId]);

  // async function fetchSessionStatus() {
  //   const res = await api.post("/api/checkSession", {
  //     sessionId,
  //   });

  //   console.log(res);

  //   const session = res.data?.session;

  //   if (!session) {
  //     setStatus("failed");
  //     return;
  //   }

  //   setStatus(session?.status);
  //   setCustomerEmail(session?.customer_details?.email);
  // }

  // if (status === "loading") {
  //   return <div>Loading...</div>;
  // }

  // if (status === "failed") {
  //   return <div>Failed to process subscription. Please try again.</div>;
  // }

  return (
    <div>
      <h1>Subscription Cancel!</h1>
      {/* <p>
        Thank you for your subscription. A confirmation email has been sent to{" "}
        Payment done
      </p> */}
    </div>
  );
}
