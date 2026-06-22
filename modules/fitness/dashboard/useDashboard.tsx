"use client";

import { useFitness } from "@/context/FitnessContext";
import { DashboardStats } from "@/types/dashboard";
import { FITNESS_GOALS } from "@/constants/goals";
import { calculateDietCompliance }
    from "@/utils/calculateDietCompliance";
import {calculateTransformationScore}
    from "@/utils/calculateTransformationScore";

export function useDashboard(): DashboardStats {

    const {
        weights,
        workouts,
        photos,
        diet,
        profile
    } = useFitness();

    const currentWeight =
        weights.length > 0
            ? weights[0].weight
            : null;

    const latestWorkout =
        workouts.length > 0
            ? workouts[0].workoutType
            : null;

    // const dietItems = [
    //
    //     ...Object.values(diet.morning),
    //     ...Object.values(diet.breakfast),
    //     ...Object.values(diet.lunch),
    //     ...Object.values(diet.preWorkout),
    //     ...Object.values(diet.postWorkout),
    //     ...Object.values(diet.dinner)
    //
    // ];

    // const completedDietItems =
    //     dietItems.filter(Boolean).length;

    const dietCompliance =
        calculateDietCompliance(diet);
    const transformationScore =
        calculateTransformationScore(

            currentWeight,

            profile.startingWeight,

            profile.targetWeight,

            profile.workoutGoalPerWeek,

            workouts.length,

            dietCompliance,

            photos.length
        );
    return {

        currentWeight,

        goalWeight:
        profile.targetWeight,

        remainingWeight:
            currentWeight !== null
                ? Number(
                    (
                        currentWeight -
                        profile.targetWeight
                    ).toFixed(1)
                )
                : null,

        totalWorkouts:
        workouts.length,

        totalPhotos:
        photos.length,

        latestWorkout,

        dietCompliance,
        transformationScore
    };
}