import { WorkoutEntry } from "@/types/workout";

interface Props {
    workouts: WorkoutEntry[];
    onDelete: (id: string) => void;
}

export default function WorkoutHistory({
                                           workouts,
                                           onDelete
                                       }: Props) {

    if (workouts.length === 0) {

        return (

            <div className="border border-zinc-800 rounded-xl p-6 mt-8">

                No workouts logged yet.

            </div>

        );
    }

    return (

        <div className="border border-zinc-800 rounded-xl p-6 mt-8">

            <h2 className="text-2xl font-semibold mb-4">
                Workout History
            </h2>

            <div className="space-y-3">

                {workouts.map(workout => (

                    <div
                        key={workout.id}
                        className="border border-zinc-800 rounded-lg p-4"
                    >

                        <div className="font-semibold">
                            {workout.workoutType}
                        </div>

                        <div className="text-zinc-400">
                            {workout.duration} mins
                        </div>

                        <div className="text-sm text-zinc-500">
                            {new Date(
                                workout.completedAt
                            ).toLocaleString()}
                        </div>

                        {workout.notes && (
                            <div className="mt-2 text-zinc-300">
                                {workout.notes}
                            </div>
                        )}
                        <button
                            onClick={() => {

                                const confirmed =
                                    window.confirm(
                                        "Delete this workout?"
                                    );

                                if (confirmed) {
                                    onDelete(workout.id);
                                }
                            }}
                        >
                            Delete Workout
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );
}