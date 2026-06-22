import { DietEntry } from "@/types/diet";

const STORAGE_KEY = "diet";

export const dietStorage = {

    get(): DietEntry | null {

        const stored =
            localStorage.getItem(STORAGE_KEY);

        return stored
            ? JSON.parse(stored)
            : null;
    },

    save(entry: DietEntry) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(entry)
        );
    }
};