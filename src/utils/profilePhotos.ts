export function isValidPhoto(photo: unknown): photo is string {
    return typeof photo === "string" && photo.trim().length > 0;
}

export function countValidPhotos(
    photos: readonly unknown[] | null | undefined,
): number {
    if (!Array.isArray(photos)) {
        return 0;
    }

    return photos.filter(isValidPhoto).length;
}
