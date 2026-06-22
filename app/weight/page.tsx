"use client";

import AppShell from "@/components/AppShell";

import WeightForm from "@/modules/fitness/weight/WeightForm";
import WeightHistory from "@/modules/fitness/weight/WeightHistory";
import WeightSummary from "@/modules/fitness/weight/WeightSummary";

import { useWeight } from "@/modules/fitness/weight/useWeight";

export default function WeightPage() {

    const {
        history,
        saveWeight,
        deleteWeight
    } = useWeight();

    return (
        <AppShell>

            <h1 className="text-5xl font-bold mb-8">
                Weight Tracking
            </h1>

            <WeightSummary history={history} />

            <WeightForm onSave={saveWeight} />

            <WeightHistory
                history={history}
                onDelete={deleteWeight}
            />

        </AppShell>
    );
}