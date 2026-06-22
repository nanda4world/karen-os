"use client";

import { useFitness }
    from "@/context/FitnessContext";

export function usePhotos() {

    const {
        photos,
        addPhoto
    } = useFitness();

    return {
        photos,
        addPhoto
    };
}