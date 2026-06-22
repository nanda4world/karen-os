import { DietEntry } from "@/types/diet";
import { calculateDietCompliance }
    from "@/utils/calculateDietCompliance";
interface Props {
    diet: DietEntry;
}

export default function DietSummary({
                                        diet
                                    }: Props) {

    const items = [

        // Morning
        diet.morning.almonds,
        diet.morning.walnuts,
        diet.morning.chia,

        // Breakfast
        diet.breakfast.oats,
        diet.breakfast.milk,
        diet.breakfast.banana,
        diet.breakfast.soya,

        // Lunch
        diet.lunch.chapati,
        diet.lunch.dalOrPaneer,
        diet.lunch.salad,

        // Pre Workout
        diet.preWorkout.roastedChana,
        diet.preWorkout.banana,

        // Post Workout
        diet.postWorkout.whey,

        // Dinner
        diet.dinner.roti,
        diet.dinner.paneerOrTofu,
        diet.dinner.vegetables,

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


    const percentage =
        calculateDietCompliance(diet);

    return (

        <div className="border border-zinc-800 rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-6">
                Diet Compliance
            </h2>

            <div className="space-y-4">

                <div>
                    <p className="text-zinc-400">
                        Completed
                    </p>

                    <p className="text-3xl font-bold">
                        {completedWithWater}
                    </p>
                </div>

                <div>
                    <p className="text-zinc-400">
                        Remaining
                    </p>

                    <p className="text-3xl font-bold">
                        {total - completedWithWater}
                    </p>
                </div>

                <div>
                    <p className="text-zinc-400">
                        Compliance
                    </p>

                    <p className="text-4xl font-bold">
                        {percentage}%
                    </p>
                </div>

            </div>

        </div>

    );

}