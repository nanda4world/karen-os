"use client";

import { useState } from "react";

import {
    PhotoType,
    ProgressPhoto
} from "@/types/photo";

interface Props {
    currentWeek: number;
    onUpload: (photo: ProgressPhoto) => void;
}

export default function PhotoUploader({
                                          currentWeek,
                                          onUpload
                                      }: Props) {

    const [type, setType] =
        useState<PhotoType>("FRONT");

    const handleFile = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {

        const file =
            e.target.files?.[0];

        if (!file) return;

        const img =
            document.createElement("img");

        const reader =
            new FileReader();

        reader.onload = () => {

            img.src =
                reader.result as string;

            img.onload = () => {

                const canvas =
                    document.createElement("canvas");

                const MAX_WIDTH = 600;

                const scale =
                    MAX_WIDTH / img.width;

                canvas.width =
                    MAX_WIDTH;

                canvas.height =
                    img.height * scale;

                const ctx =
                    canvas.getContext("2d");

                if (!ctx) return;

                ctx.drawImage(
                    img,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                const compressed =
                    canvas.toDataURL(
                        "image/jpeg",
                        0.7
                    );

                const photo: ProgressPhoto = {

                    id: crypto.randomUUID(),

                    weekNumber:
                    currentWeek,

                    type,

                    imageUrl:
                    compressed,

                    uploadedAt:
                        new Date().toISOString()
                };

                onUpload(photo);
            };
        };

        reader.readAsDataURL(file);
    };

    return (

        <div className="border border-zinc-800 rounded-xl p-6">

            <h2 className="text-2xl font-semibold mb-4">
                Weekly Check-In
            </h2>

            <div className="flex flex-col gap-4">

                <select
                    value={type}
                    onChange={(e) =>
                        setType(
                            e.target.value as PhotoType
                        )
                    }
                    className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2"
                >

                    <option value="FRONT">
                        Front
                    </option>

                    <option value="SIDE">
                        Side
                    </option>

                    <option value="BACK">
                        Back
                    </option>

                    <option value="HAIR">
                        Hair
                    </option>

                </select>

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFile}
                />

            </div>

        </div>
    );
}