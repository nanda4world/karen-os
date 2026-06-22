"use client";

import DietSection from "./DietSection";
import { DietEntry } from "@/types/diet";

interface Props {
    diet: DietEntry;
    onChange: (diet: DietEntry) => void;
}

export default function DietChecklist({
                                          diet,
                                          onChange
                                      }: Props) {

    return (

        <div className="space-y-6">

            <DietSection
                title="Morning"
                items={[
                    {
                        label: "Almonds",
                        checked: diet.morning.almonds,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                morning: {
                                    ...diet.morning,
                                    almonds:
                                        !diet.morning.almonds
                                }
                            })
                    },
                    {
                        label: "Walnuts",
                        checked: diet.morning.walnuts,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                morning: {
                                    ...diet.morning,
                                    walnuts:
                                        !diet.morning.walnuts
                                }
                            })
                    },
                    {
                        label: "Chia Seeds",
                        checked: diet.morning.chia,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                morning: {
                                    ...diet.morning,
                                    chia:
                                        !diet.morning.chia
                                }
                            })
                    }
                ]}
            />

            <DietSection
                title="Breakfast"
                items={[
                    {
                        label: "Oats",
                        checked: diet.breakfast.oats,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                breakfast: {
                                    ...diet.breakfast,
                                    oats:
                                        !diet.breakfast.oats
                                }
                            })
                    },
                    {
                        label: "Milk",
                        checked: diet.breakfast.milk,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                breakfast: {
                                    ...diet.breakfast,
                                    milk:
                                        !diet.breakfast.milk
                                }
                            })
                    },
                    {
                        label: "Banana",
                        checked: diet.breakfast.banana,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                breakfast: {
                                    ...diet.breakfast,
                                    banana:
                                        !diet.breakfast.banana
                                }
                            })
                    },
                    {
                        label: "Soya Chunks",
                        checked: diet.breakfast.soya,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                breakfast: {
                                    ...diet.breakfast,
                                    soya:
                                        !diet.breakfast.soya
                                }
                            })
                    }
                ]}
            />
            <DietSection
                title="Lunch"
                items={[
                    {
                        label: "Chapati",
                        checked: diet.lunch.chapati,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                lunch: {
                                    ...diet.lunch,
                                    chapati:
                                        !diet.lunch.chapati
                                }
                            })
                    },
                    {
                        label: "Dal / Paneer",
                        checked: diet.lunch.dalOrPaneer,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                lunch: {
                                    ...diet.lunch,
                                    dalOrPaneer:
                                        !diet.lunch.dalOrPaneer
                                }
                            })
                    },
                    {
                        label: "Salad",
                        checked: diet.lunch.salad,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                lunch: {
                                    ...diet.lunch,
                                    salad:
                                        !diet.lunch.salad
                                }
                            })
                    }
                ]}
            />
            <DietSection
                title="Pre Workout"
                items={[
                    {
                        label: "Roasted Chana",
                        checked: diet.preWorkout.roastedChana,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                preWorkout: {
                                    ...diet.preWorkout,
                                    roastedChana:
                                        !diet.preWorkout.roastedChana
                                }
                            })
                    },
                    {
                        label: "Banana",
                        checked: diet.preWorkout.banana,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                preWorkout: {
                                    ...diet.preWorkout,
                                    banana:
                                        !diet.preWorkout.banana
                                }
                            })
                    }
                ]}
            />
            <DietSection
                title="Post Workout"
                items={[
                    {
                        label: "Whey",
                        checked: diet.postWorkout.whey,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                postWorkout: {
                                    ...diet.postWorkout,
                                    whey:
                                        !diet.postWorkout.whey
                                }
                            })
                    }
                ]}
            />
            <DietSection
                title="Dinner"
                items={[
                    {
                        label: "Roti",
                        checked: diet.dinner.roti,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                dinner: {
                                    ...diet.dinner,
                                    roti:
                                        !diet.dinner.roti
                                }
                            })
                    },
                    {
                        label: "Panneer / Tofu",
                        checked: diet.dinner.paneerOrTofu,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                dinner: {
                                    ...diet.dinner,
                                    paneerOrTofu:
                                        !diet.dinner.paneerOrTofu
                                }
                            })
                    },
                    {
                        label: "Veggies",
                        checked: diet.dinner.vegetables,
                        onToggle: () =>
                            onChange({
                                ...diet,
                                dinner: {
                                    ...diet.dinner,
                                    vegetables:
                                        !diet.dinner.vegetables
                                }
                            })
                    }
                ]}
            />

        </div>
    );
}