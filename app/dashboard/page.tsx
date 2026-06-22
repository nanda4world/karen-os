"use client";

import AppShell from "@/components/AppShell";

import DashboardCards
    from "@/modules/fitness/dashboard/DashboardCards";

import { useDashboard }
    from "@/modules/fitness/dashboard/useDashboard";

export default function DashboardPage() {

    const stats =
        useDashboard();

    return (

        <AppShell>

            <div className="mb-8">

                <h1 className="text-5xl font-bold">
                    Dashboard
                </h1>

                <p className="text-zinc-400 mt-2">
                    Fitness Module Active
                </p>

                <div className="border border-zinc-800 rounded-xl p-6 mb-8">

                    <h2 className="text-2xl font-bold">
                        Welcome Back, Nandu
                    </h2>

                    <p className="text-zinc-400 mt-2">
                        Goal: 80 kg • Build Strength • Improve Boxing • Improve Endurance
                    </p>

                </div>
            </div>

            <DashboardCards
                stats={stats}
            />

        </AppShell>
    );
}