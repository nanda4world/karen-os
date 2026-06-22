export type PhotoType =
    | "FRONT"
    | "SIDE"
    | "BACK"
    | "HAIR";

export interface ProgressPhoto {
    id: string;
    weekNumber: number;
    type: PhotoType;
    imageUrl: string;
    uploadedAt: string;
}