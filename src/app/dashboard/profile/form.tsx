"use client";

import { useState } from "react";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";

import { toast } from "sonner";
import {
    Camera,
    UserRound,
    Mail,
    Phone,
    MapPin,
    FileText,
    ShieldCheck,
    Loader2,
    Save,
} from "lucide-react";
import { updateUserProfile } from "@/lib/mutions-api/services";

export type ProfileUser = {
    id: string;
    name: string;
    email: string;
    image?: string | null;
    role?: string | null;
    phone?: string | null;
    area?: string | null;
    bio?: string | null;
};

const ProfileForm = ({ user }: { user: ProfileUser }) => {
    // Initial values directly from session props
    const [name, setName] = useState(user.name || "");
    const [phone, setPhone] = useState(user.phone || "");
    const [area, setArea] = useState(user.area || "");
    const [bio, setBio] = useState(user.bio || "");

    const [image, setImage] = useState(user.image || "");
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewImage, setPreviewImage] = useState(user.image || "");

    const [loading, setLoading] = useState(false);

    // Select profile image
    const handleImageChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5 MB.");
            return;
        }

        setSelectedImage(file);
        setPreviewImage(URL.createObjectURL(file));
    };

    // Upload image to ImgBB
    const uploadImage = async (file: File): Promise<string> => {
        const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

        if (!apiKey) {
            throw new Error("ImgBB API key is missing.");
        }

        const formData = new FormData();
        formData.append("image", file);

        const response = await fetch(
            `https://api.imgbb.com/1/upload?key=${apiKey}`,
            {
                method: "POST",
                body: formData,
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error("Image upload failed.");
        }

        return data.data.url as string;
    };

    // Submit profile information
    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!name.trim()) {
            toast.error("Name is required.");
            return;
        }

        setLoading(true);

        try {
            // Keep existing image if no new image selected
            let imageUrl = image;

            // Upload new image only when selected
            if (selectedImage) {
                imageUrl = await uploadImage(selectedImage);
            }

            // Update MongoDB using existing API function
            const result = await updateUserProfile(user.id, {
                name: name.trim(),
                phone: phone.trim(),
                area: area.trim(),
                bio: bio.trim(),
                image: imageUrl,
            });

            if (!result.success) {
                throw new Error(
                    result.message || "Profile update failed."
                );
            }

            // Update Better Auth user information
            const authResult = await authClient.updateUser({
                name: name.trim(),
                image: imageUrl,
            });

            if (authResult.error) {
                throw new Error(authResult.error.message);
            }

            setImage(imageUrl);
            setPreviewImage(imageUrl);
            setSelectedImage(null);

            toast.success("Profile updated successfully!");

        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Something went wrong.";

            toast.error(message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto w-full  max-w-5xl space-y-6  p-10">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                    Update Profile
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                    Manage your personal information and keep your profile up to date.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Profile Photo */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Profile Photo
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Update your profile picture.
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-5 sm:flex-row">
                        <div className="relative h-28 w-28 shrink-0">
                            {previewImage ? (
                                <Image
                                    src={previewImage}
                                    alt="Profile preview"
                                    fill
                                    unoptimized
                                    className="rounded-full border-4 border-blue-50 object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                    <UserRound size={42} />
                                </div>
                            )}
                        </div>

                        <div className="text-center sm:text-left">
                            <h3 className="font-semibold text-gray-900">
                                {name}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                JPG, PNG or WEBP. Maximum 5 MB.
                            </p>

                            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700">
                                <Camera size={17} />
                                Change Photo

                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </label>
                        </div>
                    </div>
                </div>

                {/* Personal Information */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Personal Information
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Update your personal details below.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">

                        {/* Name */}
                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                <UserRound size={16} className="text-blue-600" />
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                required
                                className="h-12 w-full rounded-lg border border-gray-200 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                <Mail size={16} className="text-blue-600" />
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={user.email}
                                readOnly
                                className="h-12 w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm text-gray-500 outline-none"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                <Phone size={16} className="text-blue-600" />
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="Enter your phone number"
                                className="h-12 w-full rounded-lg border border-gray-200 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        {/* Role */}
                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                <ShieldCheck size={16} className="text-blue-600" />
                                Account Role
                            </label>

                            <input
                                type="text"
                                value={user.role || "customer"}
                                readOnly
                                className="h-12 w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-50 px-4 text-sm capitalize text-gray-500 outline-none"
                            />
                        </div>

                        {/* Area */}
                        <div className="md:col-span-2">
                            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                <MapPin size={16} className="text-blue-600" />
                                Area / Address
                            </label>

                            <input
                                type="text"
                                value={area}
                                onChange={(e) => setArea(e.target.value)}
                                placeholder="Enter your area or address"
                                className="h-12 w-full rounded-lg border border-gray-200 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        {/* Bio */}
                        <div className="md:col-span-2">
                            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                <FileText size={16} className="text-blue-600" />
                                About Me
                            </label>

                            <textarea
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                placeholder="Write something about yourself..."
                                rows={4}
                                className="w-full resize-none rounded-lg border border-gray-200 p-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex h-12 cursor-pointer w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        {loading ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                Saving Changes...
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                Save Changes
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProfileForm;