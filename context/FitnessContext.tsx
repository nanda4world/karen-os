"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";
import { defaultDiet } from "@/constants/defaultDiet";
import { WeightEntry } from "@/types/weight";
import { WorkoutEntry } from "@/types/workout";
import { ProgressPhoto } from "@/types/photo";
import { DietEntry } from "@/types/diet";
import { FitnessProfile }
    from "@/types/profile";

import { defaultProfile }
    from "@/constants/defaultProfile";
import { STORAGE_KEYS } from "@/constants/storageKeys";

interface FitnessContextType {

    weights: WeightEntry[];
    workouts: WorkoutEntry[];
    photos: ProgressPhoto[];
    diet: DietEntry;

    profile: FitnessProfile;

    addWeight: (weight: number) => void;
    deleteWeight: (id: string) => void;

    addWorkout: (workout: WorkoutEntry) => void;
    deleteWorkout: (id: string) => void;

    addPhoto: (photo: ProgressPhoto) => void;

    updateDiet: (diet: DietEntry) => void;

    updateProfile: (
        profile: FitnessProfile
    ) => void;
}

const FitnessContext =
    createContext<FitnessContextType | null>(
        null
    );

export function FitnessProvider({
                                    children
                                }: {
    children: React.ReactNode;
}) {

    const [weights, setWeights] =
        useState<WeightEntry[]>([]);
    const addWeight = (
        weight: number
    ) => {

        const newEntry: WeightEntry = {

            id: crypto.randomUUID(),

            weight,

            date:
                new Date().toISOString()
        };

        const updated =
            [newEntry, ...weights];

        setWeights(updated);

        localStorage.setItem(
            STORAGE_KEYS.WEIGHTS,
            JSON.stringify(updated)
        );
    };

    const deleteWeight = (
        id: string
    ) => {

        const updated =
            weights.filter(
                entry => entry.id !== id
            );

        setWeights(updated);

        localStorage.setItem(
            STORAGE_KEYS.WEIGHTS,
            JSON.stringify(updated)
        );
    };
    const [workouts, setWorkouts] =
        useState<WorkoutEntry[]>([]);
    const addWorkout = (
        workout: WorkoutEntry
    ) => {

        const updated =
            [workout, ...workouts];

        setWorkouts(updated);

        localStorage.setItem(
            STORAGE_KEYS.WORKOUTS,
            JSON.stringify(updated)
        );
    };

    const deleteWorkout = (
        id: string
    ) => {

        const updated =
            workouts.filter(
                workout => workout.id !== id
            );

        setWorkouts(updated);

        localStorage.setItem(
            STORAGE_KEYS.WORKOUTS,
            JSON.stringify(updated)
        );
    };
    const [photos, setPhotos] =
        useState<ProgressPhoto[]>([]);
    const addPhoto = (
        photo: ProgressPhoto
    ) => {

        const updated =
            [photo, ...photos];

        setPhotos(updated);

        localStorage.setItem(
            STORAGE_KEYS.PHOTOS,
            JSON.stringify(updated)
        );
    };
    const [diet, setDiet] =
        useState<DietEntry>(
            defaultDiet
        );
    const [profile, setProfile] =
        useState<FitnessProfile>(
            defaultProfile
        );
    const updateDiet = (
        updatedDiet: DietEntry
    ) => {

        setDiet(updatedDiet);

        localStorage.setItem(
            STORAGE_KEYS.DIET,
            JSON.stringify(updatedDiet)
        );
    };
    const updateProfile = (
        updatedProfile: FitnessProfile
    ) => {

        setProfile(updatedProfile);

        localStorage.setItem(
            STORAGE_KEYS.PROFILE,
            JSON.stringify(updatedProfile)
        );
    };
    useEffect(() => {

        const storedWeights =
            JSON.parse(
                localStorage.getItem(
                    STORAGE_KEYS.WEIGHTS
                ) || "[]"
            );

        const storedWorkouts =
            JSON.parse(
                localStorage.getItem(
                    STORAGE_KEYS.WORKOUTS
                ) || "[]"
            );
        const storedProfile =
            JSON.parse(
                localStorage.getItem(
                    STORAGE_KEYS.PROFILE
                ) || "null"
            );
        const storedPhotos =
            JSON.parse(
                localStorage.getItem(
                    STORAGE_KEYS.PHOTOS
                ) || "[]"
            );

        const storedDiet =
            JSON.parse(
                localStorage.getItem(
                    STORAGE_KEYS.DIET
                ) || "null"
            );

        setWeights(storedWeights);
        setWorkouts(storedWorkouts);
        setPhotos(storedPhotos);
        if (storedDiet) {
            setDiet(storedDiet);
        }
        if (storedProfile) {
            setProfile(storedProfile);
        }

    }, []);

    return (

        <FitnessContext.Provider
            value={{
                weights,
                workouts,
                photos,
                diet,
                profile,
                addWeight,
                deleteWeight,
                addWorkout,
                deleteWorkout,
                addPhoto,
                updateDiet,
                updateProfile
            }}
        >
            {children}
        </FitnessContext.Provider>
    );
}

export function useFitness() {

    const context =
        useContext(FitnessContext);

    if (!context) {

        throw new Error(
            "useFitness must be used inside FitnessProvider"
        );
    }

    return context;
}