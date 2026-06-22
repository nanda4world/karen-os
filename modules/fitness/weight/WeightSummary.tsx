import { WeightEntry } from "@/types/weight";

interface Props {
    history: WeightEntry[];
}

export default function WeightSummary({
                                          history
                                      }: Props) {

    const currentWeight =
        history.length > 0
            ? history[0].weight
            : "--";

    const goalWeight = 80;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="border border-zinc-800 rounded-xl p-6">

                <h2 className="text-zinc-400 mb-2">
                    Current Weight
                </h2>

                <div className="text-4xl font-bold">
                    {currentWeight} kg
                </div>

            </div>

            <div className="border border-zinc-800 rounded-xl p-6">

                <h2 className="text-zinc-400 mb-2">
                    Goal Weight
                </h2>

                <div className="text-4xl font-bold">
                    {goalWeight} kg
                </div>

            </div>

        </div>
    );
}