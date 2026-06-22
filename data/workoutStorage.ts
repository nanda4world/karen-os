import { WorkoutEntry } from "@/types/workout";

const STORAGE_KEY = "workouts";

export const workoutStorage = {

    getAll(): WorkoutEntry[] {

        const stored =
            localStorage.getItem(STORAGE_KEY);

        return stored
            ? JSON.parse(stored)
            : [];
    },

    saveAll(workouts: WorkoutEntry[]) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(workouts)
        );
    }
};