"use client";

import {
    ChangeEvent,
    DragEvent,
    FormEvent,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { ImagePlus, LoaderCircle, Trash2, Upload } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";
import { submitUserReport } from "@/utils/api/userReports";
import { compressImage } from "@/utils/imageCompression";
import { deleteReportImages, uploadReportImages } from "@/utils/reportImages";

const MAX_SCREENSHOTS = 5;
const MAX_IMAGE_SIZE_BYTES = 1024 * 1024;

type PendingImage = {
    id: string;
    file: File;
    previewUrl: string;
};

type UploadedScreenshot = {
    imageId: string;
    url: string;
};

type ReportUserModalProps = {
    isOpen: boolean;
    onClose: () => void;
    reporteeUid: string;
    reporteeName?: string;
};

export default function ReportUserModal({
    isOpen,
    onClose,
    reporteeUid,
    reporteeName,
}: ReportUserModalProps) {
    const { toast } = useToast();
    const inputRef = useRef<HTMLInputElement>(null);
    const imagesRef = useRef<PendingImage[]>([]);
    const uploadedScreenshotsRef = useRef<UploadedScreenshot[]>([]);
    const [description, setDescription] = useState("");
    const [images, setImages] = useState<PendingImage[]>([]);
    const [isDragOver, setIsDragOver] = useState(false);
    const [isCompressing, setIsCompressing] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    useEffect(() => {
        imagesRef.current = images;
    }, [images]);

    const discardUploadedScreenshots = useCallback(() => {
        const uploadedScreenshots = uploadedScreenshotsRef.current;
        uploadedScreenshotsRef.current = [];

        if (uploadedScreenshots.length > 0) {
            void deleteReportImages(uploadedScreenshots.map(({ url }) => url));
        }
    }, []);

    useEffect(() => () => {
        imagesRef.current.forEach((image) => URL.revokeObjectURL(image.previewUrl));
        discardUploadedScreenshots();
    }, [discardUploadedScreenshots]);

    const resetForm = useCallback((deleteUploadedScreenshots = true) => {
        if (deleteUploadedScreenshots) {
            discardUploadedScreenshots();
        } else {
            uploadedScreenshotsRef.current = [];
        }
        setDescription("");
        setImages((currentImages) => {
            currentImages.forEach((image) => URL.revokeObjectURL(image.previewUrl));
            return [];
        });
        setFormError(null);
        setIsDragOver(false);
    }, [discardUploadedScreenshots]);

    const handleClose = useCallback(() => {
        if (isCompressing || isSubmitting) return;
        resetForm();
        onClose();
    }, [isCompressing, isSubmitting, onClose, resetForm]);

    const addFiles = useCallback(async (selectedFiles: File[]) => {
        if (isCompressing || isSubmitting) return;

        discardUploadedScreenshots();

        const imageFiles = selectedFiles.filter((file) => file.type.startsWith("image/"));
        if (imageFiles.length !== selectedFiles.length) {
            setFormError("Please choose image files only.");
        }

        const remainingSlots = MAX_SCREENSHOTS - imagesRef.current.length;
        if (remainingSlots <= 0) {
            setFormError(`You can attach a maximum of ${MAX_SCREENSHOTS} screenshots.`);
            return;
        }

        const acceptedFiles = imageFiles.slice(0, remainingSlots);
        if (acceptedFiles.length === 0) return;

        if (imageFiles.length > remainingSlots) {
            setFormError(`Only ${remainingSlots} more screenshot${remainingSlots === 1 ? "" : "s"} can be attached.`);
        } else {
            setFormError(null);
        }

        setIsCompressing(true);
        try {
            const compressedFiles = await Promise.all(acceptedFiles.map(compressImage));
            if (compressedFiles.some((file) => file.size > MAX_IMAGE_SIZE_BYTES)) {
                throw new Error("Choose a smaller image.");
            }

            const newImages = compressedFiles.map((file) => ({
                id: crypto.randomUUID(),
                file,
                previewUrl: URL.createObjectURL(file),
            }));
            setImages((currentImages) => [...currentImages, ...newImages]);
        } catch (error) {
            console.error("Failed to process report screenshots:", error);
            setFormError(
                error instanceof Error
                    ? error.message
                    : "Unable to load images. Try different images.",
            );
        } finally {
            setIsCompressing(false);
        }
    }, [discardUploadedScreenshots, isCompressing, isSubmitting]);

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(event.target.files ?? []);
        event.target.value = "";
        void addFiles(selectedFiles);
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setIsDragOver(false);
        void addFiles(Array.from(event.dataTransfer.files));
    };

    const removeImage = (id: string) => {
        if (isCompressing || isSubmitting) return;
        discardUploadedScreenshots();
        setImages((currentImages) => {
            const imageToRemove = currentImages.find((image) => image.id === id);
            if (imageToRemove) URL.revokeObjectURL(imageToRemove.previewUrl);
            return currentImages.filter((image) => image.id !== id);
        });
        setFormError(null);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmedDescription = description.trim();

        if (!trimmedDescription) {
            setFormError("Please describe why you are reporting this user.");
            return;
        }

        if (isCompressing || isSubmitting) return;

        setFormError(null);
        setIsSubmitting(true);
        try {
            const existingUploads = uploadedScreenshotsRef.current;
            const canReuseUploads =
                existingUploads.length === images.length &&
                existingUploads.every((upload, index) => upload.imageId === images[index]?.id);
            const screenshots = canReuseUploads
                ? existingUploads.map(({ url }) => url)
                : await uploadReportImages(images.map((image) => image.file));

            if (!canReuseUploads) {
                uploadedScreenshotsRef.current = screenshots.map((url, index) => ({
                    imageId: images[index].id,
                    url,
                }));
            }

            const result = await submitUserReport({
                reportee_uid: reporteeUid,
                description: trimmedDescription,
                screenshots,
            });

            if (!result.ok) {
                throw new Error(result.error);
            }

            resetForm(false);
            onClose();
            toast({
                type: "success",
                title: "Report submitted",
                description: "Thank you. Our team will review your report.",
            });
        } catch (error) {
            console.error("Failed to submit user report:", error);
            setFormError(
                error instanceof Error
                    ? error.message
                    : "We could not submit your report. Please try again.",
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const isBusy = isCompressing || isSubmitting;
    const reporteeLabel = reporteeName ? ` ${reporteeName}` : " this user";

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Report user">
            <form onSubmit={handleSubmit} className="mt-4 space-y-5">
                <p className="text-sm leading-relaxed text-gray-600">
                    Tell us what happened with{reporteeLabel}. Your report will be reviewed by our team.
                </p>

                <div>
                    <label htmlFor="report-description" className="mb-2 block text-sm font-semibold text-gray-800">
                        Description <span className="text-red-600">*</span>
                    </label>
                    <textarea
                        id="report-description"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        disabled={isBusy}
                        rows={4}
                        placeholder="Describe the issue as clearly as you can..."
                        className="w-full resize-y rounded-xl border border-[#F1EADA] bg-white px-3 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-4 focus:ring-orange-100 disabled:cursor-not-allowed disabled:bg-gray-50"
                    />
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between gap-3">
                        <label className="text-sm font-semibold text-gray-800">Screenshots <span className="font-normal text-gray-500">(optional)</span></label>
                        <span className="text-xs font-medium text-gray-500">{images.length}/{MAX_SCREENSHOTS}</span>
                    </div>
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                        disabled={isBusy || images.length >= MAX_SCREENSHOTS}
                        className="sr-only"
                    />
                    <div
                        role="button"
                        tabIndex={0}
                        onClick={() => inputRef.current?.click()}
                        onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
                        }}
                        onDragOver={(event) => {
                            event.preventDefault();
                            if (!isBusy && images.length < MAX_SCREENSHOTS) setIsDragOver(true);
                        }}
                        onDragLeave={() => setIsDragOver(false)}
                        onDrop={handleDrop}
                        className={`cursor-pointer rounded-xl border border-dashed px-4 py-5 text-center transition ${
                            isDragOver
                                ? "border-primary bg-orange-50"
                                : "border-[#E8DECB] bg-[#FFFCF7] hover:border-primary hover:bg-orange-50/60"
                        } ${isBusy || images.length >= MAX_SCREENSHOTS ? "cursor-not-allowed opacity-60" : ""}`}
                    >
                        {isCompressing ? (
                            <LoaderCircle className="mx-auto h-6 w-6 animate-spin text-primary" aria-label="Loading screenshots" />
                        ) : (
                            <ImagePlus className="mx-auto h-6 w-6 text-primary" />
                        )}
                        <p className="mt-2 text-sm font-medium text-gray-700">
                            {isCompressing ? "Loading..." : "Drop screenshots here or click to browse"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">Up to five images.</p>
                    </div>

                    {images.length > 0 && (
                        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                            {images.map((image, index) => (
                                <div key={image.id} className="group relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl border border-[#F1EADA] bg-gray-100">
                                    <img src={image.previewUrl} alt={`Screenshot ${index + 1}`} className="h-full w-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(image.id)}
                                        disabled={isBusy}
                                        className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-red-600 shadow-sm transition hover:bg-red-50 disabled:cursor-not-allowed"
                                        aria-label={`Remove screenshot ${index + 1}`}
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {formError && (
                    <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-700">
                        {formError}
                    </p>
                )}

                <div className="flex justify-end gap-3 border-t border-[#F1EADA] pt-4">
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={isBusy}
                        className="rounded-xl border border-[#E8DECB] px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isBusy}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e88200] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                        {isSubmitting ? "Submitting..." : "Submit report"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
