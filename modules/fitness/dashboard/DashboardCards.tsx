import { DashboardStats } from "@/types/dashboard";
import {workoutLabels} from "@/utils/workoutLabels";

interface Props {
    stats: DashboardStats;
}

export default function DashboardCards({
                                           stats
                                       }: Props) {

    return (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="border border-zinc-800 rounded-xl p-6">
                <h2 className="text-zinc-400">
                    Current Weight
                </h2>

                <div className="text-3xl font-bold mt-2">
                    {stats.currentWeight ?? "--"} kg
                </div>
            </div>

            <div className="border border-zinc-800 rounded-xl p-6">
                <h2 className="text-zinc-400">
                    Workouts Logged
                </h2>

                <div className="text-3xl font-bold mt-2">
                    {stats.totalWorkouts}
                </div>
            </div>

            <div className="border border-zinc-800 rounded-xl p-6">
                <h2 className="text-zinc-400">
                    Progress Photos
                </h2>

                <div className="text-3xl font-bold mt-2">
                    {stats.totalPhotos}
                </div>
            </div>

            <div className="border border-zinc-800 rounded-xl p-6">
                <h2 className="text-zinc-400">
                    Goal Weight
                </h2>

                <div className="text-3xl font-bold mt-2">
                    {stats.goalWeight} kg
                </div>
            </div>

            <div className="border border-zinc-800 rounded-xl p-6">
                <h2 className="text-zinc-400">
                    Remaining
                </h2>

                <div className="text-3xl font-bold mt-2">
                    {stats.remainingWeight ?? "--"} kg
                </div>
            </div>
            <div className="border border-zinc-800 rounded-xl p-6">
                <h2 className="text-zinc-400">
                    Diet Compliance
                </h2>

                <div className="text-3xl font-bold mt-2">
                    {stats.dietCompliance}%
                </div>
            </div>
            <div className="border border-zinc-800 rounded-xl p-6">

                <h2 className="text-zinc-400">
                    Transformation Score
                </h2>

                <div className="text-3xl font-bold mt-2">

                    {stats.transformationScore}/100

                </div>

            </div>

            <div className="border border-zinc-800 rounded-xl p-6">
                <h2 className="text-zinc-400">
                    Latest Workout
                </h2>

                <div className="text-lg font-bold mt-2">
                    {stats.latestWorkout
                        ? workoutLabels[stats.latestWorkout]
                        : "--"}
                </div>
            </div>

        </div>
    );
}