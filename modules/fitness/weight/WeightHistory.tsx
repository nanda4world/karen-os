import { WeightEntry } from "@/types/weight";

interface Props {
    history: WeightEntry[];
    onDelete: (id: string) => void;
}

export default function WeightHistory({
                                          history,
                                          onDelete
                                      }: Props) {

    return (
        <div className="border border-zinc-800 rounded-xl p-6 mt-8">

            <h2 className="text-2xl font-semibold mb-4">
                Weight History
            </h2>

            {history.length === 0 ? (
                <p>No entries yet</p>
            ) : (
                <div className="space-y-3">

                    {history.map((entry) => (

                        <div
                            key={entry.id}
                            className="flex justify-between items-center border border-zinc-800 rounded-lg p-3"
                        >

                            <div>
                                <div>{entry.weight} kg</div>
                                <div className="text-sm text-zinc-500">
                                    {new Date(entry.date)
                                        .toLocaleString()}
                                </div>
                            </div>

                            <button
                                onClick={() => onDelete(entry.id)}
                                className="text-red-500"
                            >
                                Delete
                            </button>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}