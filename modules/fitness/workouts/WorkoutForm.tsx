"use client";

import { useState } from "react";

import {
    WorkoutEntry,
    WorkoutType
} from "@/types/workout";

interface Props {
    onSave: (workout: WorkoutEntry) => void;
}

export default function WorkoutForm({
                                        onSave
                                    }: Props) {
    const [error, setError] =
        useState("");
    const [workoutType, setWorkoutType] =
        useState<WorkoutType>("CHEST_TRICEPS");

    const [duration, setDuration] =
        useState("");

    const [notes, setNotes] =
        useState("");

    const saveWorkout = () => {

        const durationValue = Number(duration);

        if (
            !duration.trim() ||
            isNaN(durationValue) ||
            durationValue < 5 ||
            durationValue > 300
        ) {
            setError(
                "Workout duration must be between 5 and 300 minutes"
            );
            return;
        }

        setError("");

        const workout: WorkoutEntry = {
            id: crypto.randomUUID(),
            workoutType,
            duration: durationValue,
            notes,
            completedAt: new Date().toISOString()
        };

        onSave(workout);

        setDuration("");
        setNotes("");
    };

    return (

        <div className="border border-zinc-800 rounded-xl p-6 mt-8">

            <h2 className="text-2xl font-semibold mb-4">
                Log Workout
            </h2>

            <div className="flex flex-col gap-4">

                <select
                    value={workoutType}
                    onChange={(e) =>
                        setWorkoutType(
                            e.target.value as WorkoutType
                        )
                    }
                    className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2"
                >

                    <option value="CHEST_TRICEPS">
                        Chest + Triceps
                    </option>

                    <option value="BOXING_CONDITIONING">
                        Boxing + Conditioning
                    </option>

                    <option value="BACK_BICEPS">
                        Back + Biceps
                    </option>

                    <option value="RECOVERY">
                        Recovery
                    </option>

                    <option value="LEGS_SHOULDERS">
                        Legs + Shoulders
                    </option>

                    <option value="BOXING_CORE">
                        Boxing + Core
                    </option>

                    <option value="CRICKET">
                        Cricket
                    </option>

                    <option value="BADMINTON">
                        Badminton
                    </option>

                </select>

                <input
                    type="number"
                    placeholder="Duration (minutes)"
                    value={duration}
                    onChange={(e) =>
                        setDuration(e.target.value)
                    }
                    className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2"
                />

                <textarea
                    placeholder="Notes"
                    value={notes}
                    onChange={(e) =>
                        setNotes(e.target.value)
                    }
                    className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2"
                />
                {error && (
                    <p className="text-red-500">
                        {error}
                    </p>
                )}
                <button
                    onClick={saveWorkout}
                    disabled={!duration.trim()}
                    className={`
        px-6 py-2 rounded-lg font-semibold
        ${duration.trim()
                        ? "bg-white text-black"
                        : "bg-zinc-700 text-zinc-400 cursor-not-allowed"}
    `}
                >
                    Save Workout
                </button>

            </div>

        </div>
    );
}