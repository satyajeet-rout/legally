import AddTeamMemberCard from "@/components/AddTeamMemberCard";
import { TeamDataTable } from "@/components/TeamDataTable";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Team() {
  return (
    <div className="w-full h-screen bg-slate-100">
      <div className="m-5 space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          Team Overview
        </h1>
        <p className="text-lg text-slate-600/80 font-light leading-relaxed">
          Manage your documents, clients, and team all in one place
        </p>
      </div>

      <div className="flex justify-around items-center">
        <div className="w-1/3 m-2">
          <AddTeamMemberCard />
        </div>
        <div className="w-2/3 m-2">
          <TeamDataTable />
        </div>
      </div>
    </div>
  );
}
