import { WeightEntry } from "@/types/weight";
import { STORAGE_KEYS } from "@/constants/storageKeys";

export const weightStorage = {

    getAll(): WeightEntry[] {

        const stored =
            localStorage.getItem(
                STORAGE_KEYS.WEIGHTS
            );

        return stored
            ? JSON.parse(stored)
            : [];
    },

    saveAll(
        weights: WeightEntry[]
    ) {

        localStorage.setItem(
            STORAGE_KEYS.WEIGHTS,
            JSON.stringify(weights)
        );
    }
};