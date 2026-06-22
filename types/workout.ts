export type WorkoutType =
    | "CHEST_TRICEPS"
    | "BOXING_CONDITIONING"
    | "BACK_BICEPS"
    | "RECOVERY"
    | "LEGS_SHOULDERS"
    | "BOXING_CORE"
    | "CRICKET"
    | "BADMINTON";

export interface WorkoutEntry {
    id: string;
    workoutType: WorkoutType;
    duration: number;
    completedAt: string;
    notes?: string;
}