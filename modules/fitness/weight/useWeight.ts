"use client";

import { useFitness } from "@/context/FitnessContext";

export function useWeight() {

    const {
        weights,
        addWeight,
        deleteWeight
    } = useFitness();

    return {
        history: weights,
        saveWeight: addWeight,
        deleteWeight
    };
}