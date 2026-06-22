"use client";

import AppShell from "@/components/AppShell";

import PhotoUploader
    from "@/modules/fitness/photos/PhotoUploader";

import PhotoGallery
    from "@/modules/fitness/photos/PhotoGallery";

import { usePhotos }
    from "@/modules/fitness/photos/usePhotos";

export default function PhotosPage() {

    const {
        photos,
        addPhoto
    } = usePhotos();
    const currentWeek =
        Math.max(
            ...photos.map(p => p.weekNumber),
            0
        ) + 1;
    return (

        <AppShell>

            <h1 className="text-5xl font-bold mb-8">
                Progress Photos
            </h1>

            <PhotoUploader
                currentWeek={currentWeek}
                onUpload={addPhoto}
            />

            <PhotoGallery
                photos={photos}
            />

        </AppShell>

    );
}