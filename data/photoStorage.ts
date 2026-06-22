import { ProgressPhoto } from "@/types/photo";

const STORAGE_KEY = "progressPhotos";

export const photoStorage = {

    getAll(): ProgressPhoto[] {

        const stored =
            localStorage.getItem(STORAGE_KEY);

        return stored
            ? JSON.parse(stored)
            : [];
    },

    saveAll(photos: ProgressPhoto[]) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(photos)
        );
    }

};