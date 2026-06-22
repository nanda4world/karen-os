"use client";

import DietChecklist from "@/modules/fitness/diet/DietChecklist";
import { useDiet } from "@/modules/fitness/diet/useDiet";
import DietSummary
    from "@/modules/fitness/diet/DietSummary";
import WaterTracker from "@/modules/fitness/diet/WaterTracker";
export default function DietPage() {

    const {
        diet,
        updateDiet
    } = useDiet();

    return (

        <div className="p-8">

            <h1 className="text-5xl font-bold mb-8">
                Diet Tracking
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2">

                    <DietChecklist
                        diet={diet}
                        onChange={updateDiet}
                    />

                </div>

                <div>

                    <DietSummary
                        diet={diet}
                    />
                    <WaterTracker
                        litres={diet.waterLitres}
                        onChange={(value) =>
                            updateDiet({
                                ...diet,
                                waterLitres: value
                            })
                        }
                    />
                </div>

            </div>

        </div>
    );
}