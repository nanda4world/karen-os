import { ProgressPhoto } from "@/types/photo";

interface Props {
    photos: ProgressPhoto[];
}

export default function PhotoGallery({
                                         photos
                                     }: Props) {

    if (photos.length === 0) {

        return (

            <div className="border border-zinc-800 rounded-xl p-6 mt-8">

                No photos uploaded yet.

            </div>

        );
    }

    return (

        <div className="mt-8">

            <h2 className="text-3xl font-bold mb-6">
                Weekly Progress
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {photos.map(photo => (

                    <div
                        key={photo.id}
                        className="border border-zinc-800 rounded-xl p-4"
                    >

                        <div className="mb-3 text-zinc-400">

                            Week {photo.weekNumber}
                            {" • "}
                            {photo.type}

                        </div>

                        <img
                            src={photo.imageUrl}
                            alt={photo.type}
                            className="rounded-lg w-full"
                        />

                    </div>

                ))}

            </div>

        </div>
    );
}