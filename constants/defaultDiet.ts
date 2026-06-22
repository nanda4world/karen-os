import { DietEntry } from "@/types/diet";

export const defaultDiet: DietEntry = {

    dayType: "TRAINING",

    morning: {
        almonds: false,
        walnuts: false,
        chia: false
    },

    breakfast: {
        oats: false,
        milk: false,
        banana: false,
        soya: false
    },

    lunch: {
        chapati: false,
        dalOrPaneer: false,
        salad: false
    },

    preWorkout: {
        roastedChana: false,
        banana: false
    },

    postWorkout: {
        whey: false
    },

    dinner: {
        roti: false,
        paneerOrTofu: false,
        vegetables: false
    },

    waterLitres: 0,

    date: new Date().toISOString()
};