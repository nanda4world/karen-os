export type DayType =
    | "TRAINING"
    | "RECOVERY";

export interface DietEntry {

    dayType: DayType;

    morning: {
        almonds: boolean;
        walnuts: boolean;
        chia: boolean;
    };

    breakfast: {
        oats: boolean;
        milk: boolean;
        banana: boolean;
        soya: boolean;
    };

    lunch: {
        chapati: boolean;
        dalOrPaneer: boolean;
        salad: boolean;
    };

    preWorkout: {
        roastedChana: boolean;
        banana: boolean;
    };

    postWorkout: {
        whey: boolean;
    };

    dinner: {
        roti: boolean;
        paneerOrTofu: boolean;
        vegetables: boolean;
    };

    waterLitres: number;

    date: string;
}