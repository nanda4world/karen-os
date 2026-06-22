"use client";

import { useFitness } from "@/context/FitnessContext";

export function useDiet() {

    const {
        diet,
        updateDiet
    } = useFitness();

    return {
        diet,
        updateDiet
    };
}