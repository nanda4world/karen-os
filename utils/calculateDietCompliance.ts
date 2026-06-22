import { DietEntry } from "@/types/diet";

export function calculateDietCompliance(
    diet: DietEntry
) {

    const items = [

        diet.morning.almonds,
        diet.morning.walnuts,
        diet.morning.chia,

        diet.breakfast.oats,
        diet.breakfast.milk,
        diet.breakfast.banana,
        diet.breakfast.soya,

        diet.lunch.chapati,
        diet.lunch.dalOrPaneer,
        diet.lunch.salad,

        diet.preWorkout.roastedChana,
        diet.preWorkout.banana,

        diet.postWorkout.whey,

        diet.dinner.roti,
        diet.dinner.paneerOrTofu,
        diet.dinner.vegetables
    ];

    const completed =
        items.filter(Boolean).length;

    const waterScore =
        Math.min(
            diet.waterLitres,
            4
        );

    const completedWithWater =
        completed + waterScore;

    const total =
        items.length + 4;

    return Math.round(
        (completedWithWater / total) * 100
    );
}