import { auth, storage } from "@/firebase/firebase";
import {
    deleteObject,
    getDownloadURL,
    ref,
    uploadBytes,
} from "firebase/storage";

const REPORT_IMAGES_PATH = "user_reports";

export async function deleteReportImages(urls: string[]): Promise<void> {
    await Promise.allSettled(
        urls.map((url) => deleteObject(ref(storage, url))),
    );
}

export async function uploadReportImages(files: File[]): Promise<string[]> {
    const user = auth.currentUser;
    if (!user) {
        throw new Error("You are not signed in. Please log in and try again.");
    }

    const uploadedUrls: string[] = [];

    try {
        for (const file of files) {
            const filePath = `${REPORT_IMAGES_PATH}/${user.uid}/${crypto.randomUUID()}.webp`;
            const imageRef = ref(storage, filePath);

            await uploadBytes(imageRef, file, {
                contentType: "image/webp",
                cacheControl: "private, max-age=31536000",
            });
            uploadedUrls.push(await getDownloadURL(imageRef));
        }

        return uploadedUrls;
    } catch (error) {
        await deleteReportImages(uploadedUrls);
        throw error;
    }
}
