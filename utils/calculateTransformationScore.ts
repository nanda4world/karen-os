export function calculateTransformationScore(

    currentWeight: number | null,

    startingWeight: number,

    targetWeight: number,

    workoutGoalPerWeek: number,

    totalWorkouts: number,

    dietCompliance: number,

    totalPhotos: number

) {

    // Weight Score (30)

    let weightScore = 0;

    if (currentWeight !== null) {

        const totalNeeded =
            startingWeight - targetWeight;

        const totalLost =
            startingWeight - currentWeight;

        weightScore =
            Math.max(
                0,
                Math.min(
                    100,
                    (totalLost / totalNeeded) * 100
                )
            );
    }

    // Workout Score (30)

    const workoutScore =
        Math.min(
            100,
            (totalWorkouts / workoutGoalPerWeek) * 100
        );

    // Diet Score (25)

    const dietScore =
        dietCompliance;

    // Photo Score (15)

    const photoScore =
        totalPhotos > 0
            ? 100
            : 0;

    return Math.round(

        (weightScore * 0.30) +

        (workoutScore * 0.30) +

        (dietScore * 0.25) +

        (photoScore * 0.15)

    );
}