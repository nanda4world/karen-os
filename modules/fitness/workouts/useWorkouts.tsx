"use client";

import { useFitness }
    from "@/context/FitnessContext";

export function useWorkouts() {

    const {
        workouts,
        addWorkout,
        deleteWorkout
    } = useFitness();

    return {
        workouts,
        addWorkout,
        deleteWorkout
    };
}