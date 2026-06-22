import { WorkoutEntry } from "@/types/workout";

interface Props {
    workouts: WorkoutEntry[];
}

export default function WorkoutSummary({
                                           workouts
                                       }: Props) {

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="border border-zinc-800 rounded-xl p-6">

                <h2 className="text-zinc-400">
                    Total Workouts
                </h2>

                <div className="text-4xl font-bold mt-2">
                    {workouts.length}
                </div>

            </div>

            <div className="border border-zinc-800 rounded-xl p-6">

                <h2 className="text-zinc-400">
                    This Week
                </h2>

                <div className="text-4xl font-bold mt-2">
                    {workouts.length}
                </div>

            </div>

        </div>
    );
}