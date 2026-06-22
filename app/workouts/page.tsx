"use client";

import AppShell from "@/components/AppShell";

import WorkoutForm
    from "@/modules/fitness/workouts/WorkoutForm";

import WorkoutHistory
    from "@/modules/fitness/workouts/WorkoutHistory";

import WorkoutSummary
    from "@/modules/fitness/workouts/WorkoutSummary";

import { useWorkouts }
    from "@/modules/fitness/workouts/useWorkouts";

export default function WorkoutsPage() {

    const {
        workouts,
        addWorkout,
        deleteWorkout
    } = useWorkouts();

    return (

        <AppShell>

            <h1 className="text-5xl font-bold mb-8">
                Workout Tracking
            </h1>

            <WorkoutSummary
                workouts={workouts}
            />

            <WorkoutForm
                onSave={addWorkout}
            />

            <WorkoutHistory
                workouts={workouts}
                onDelete={deleteWorkout}
            />

        </AppShell>

    );
}