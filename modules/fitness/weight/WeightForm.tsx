"use client";

import { useState } from "react";

interface Props {
    onSave: (weight: number) => void;
}

export default function WeightForm({
                                       onSave
                                   }: Props) {

    const [weight, setWeight] = useState("");
    const [error, setError] = useState("");

    const saveWeight = () => {

        const weightValue = Number(weight);

        if (
            !weight.trim() ||
            isNaN(weightValue) ||
            weightValue < 30 ||
            weightValue > 300
        ) {
            setError(
                "Weight must be between 30 kg and 300 kg"
            );
            return;
        }

        setError("");

        onSave(weightValue);

        setWeight("");
    };

    return (

        <div className="border border-zinc-800 rounded-xl p-6 mt-8">

            <h2 className="text-2xl font-semibold mb-4">
                Add Today's Weight
            </h2>

            <div className="flex gap-4">

                <input
                    type="number"
                    step="0.1"
                    value={weight}
                    onChange={(e) =>
                        setWeight(e.target.value)
                    }
                    placeholder="Enter weight"
                    className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2"
                />

                <button
                    onClick={saveWeight}
                    disabled={!weight.trim()}
                    className={`
                        px-6 py-2 rounded-lg font-semibold
                        ${
                        weight.trim()
                            ? "bg-white text-black"
                            : "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                    }
                    `}
                >
                    Save
                </button>

            </div>

            {error && (
                <p className="text-red-500 mt-3">
                    {error}
                </p>
            )}

        </div>
    );
}