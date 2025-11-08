"use client";

import { useEffect, useState } from "react";
import supabase from '@/lib/supabase';
import { useRouter } from "next/navigation";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiEdit3,
  FiSave,
  FiX,
  FiCamera,
  FiLogOut,
} from "react-icons/fi";

interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  city: string;
  category: string;
  age?: number;
  gender?: string;
  created_at: string;
  avatar_url?: string;
}

export default function AccountPage() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState<Partial<UserProfile>>({});
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  // Fetch user + profile
  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser();
        if (authError || !authData.user) {
          router.push("/login");
          return;
        }
        setUser(authData.user);

        // Fetch profile from Supabase
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select(
            "id, email, full_name, phone, city, category, age, gender, created_at"
          )
          .eq("id", authData.user.id)
          .single();

        if (profileError) {
          console.error("Error fetching profile:", profileError);
        } else if (profileData) {
          setProfile(profileData);
          setEditForm(profileData);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, [router]);

  // Handle edit toggle
  const handleEdit = () => {
    setEditing(true);
    setEditForm(profile || {});
  };

  const handleCancel = () => {
    setEditing(false);
    setEditForm(profile || {});
  };

  // Save updated profile
  const handleSave = async () => {
    if (!profile) return;
    setSaving(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: editForm.full_name,
          phone: editForm.phone,
          city: editForm.city,
          category: editForm.category,
          age: editForm.age,
          gender: editForm.gender,
        })
        .eq("id", profile.id);

      if (error) {
        console.error("Error updating profile:", error);
      } else {
        setProfile({ ...profile, ...editForm } as UserProfile);
        setEditing(false);
      }
    } catch (error) {
      console.error("Error saving profile:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (
    field: keyof UserProfile,
    value: string | number
  ) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      router.push("/login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0 || !profile) {
      return;
    }

    const file = e.target.files[0];
    const fileExt = file.name.split('.').pop();
    const fileName = `${profile.id}-${Math.random()}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    setUploading(true);

    try {
      // Upload image to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        throw uploadError;
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      const avatarUrl = urlData.publicUrl;

      // Update profile with new avatar URL
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: avatarUrl })
        .eq('id', profile.id);

      if (updateError) {
        throw updateError;
      }

      // Update local state
      setProfile({ ...profile, avatar_url: avatarUrl });
      setEditForm({ ...editForm, avatar_url: avatarUrl });
    } catch (error) {
      console.error('Error uploading avatar:', error);
      alert('Failed to upload avatar. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 w-full p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Account Details
              </h1>
              <p className="text-gray-400 mt-1 text-sm sm:text-base">
                Manage your personal information
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            {!editing ? (
              <>
                <button
                  onClick={handleEdit}
                  className="w-full sm:w-auto bg-gradient-to-r from-red-500 to-red-700 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <FiEdit3 />
                  Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full sm:w-auto bg-gray-700 hover:bg-gray-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <FiLogOut />
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleCancel}
                  className="flex-1 sm:flex-none bg-gray-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-gray-700 transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <FiX />
                  <span className="hidden xs:inline">Cancel</span>
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 sm:flex-none bg-gradient-to-r from-green-500 to-green-700 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50 text-sm sm:text-base"
                >
                  <FiSave />
                  {saving ? "Saving..." : <span className="hidden xs:inline">Save Changes</span>}
                  {saving ? "" : <span className="xs:hidden">Save</span>}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-black/50 backdrop-blur-sm border border-red-500/20 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center">
                {profile?.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt="Avatar"
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover"
                  />
                ) : (
                  <FiUser className="text-white text-2xl sm:text-3xl" />
                )}
              </div>
              {editing && (
                <>
                  <input
                    type="file"
                    id="avatar-upload"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                  <label
                    htmlFor="avatar-upload"
                    className="absolute bottom-0 right-0 bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 transition-colors cursor-pointer"
                  >
                    {uploading ? (
                      <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <FiCamera size={14} className="sm:w-4 sm:h-4" />
                    )}
                  </label>
                </>
              )}
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {profile?.full_name || "User"}
              </h2>
              <p className="text-gray-400 text-sm sm:text-base break-all">{profile?.email}</p>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                Member since{" "}
                {profile?.created_at
                  ? new Date(profile.created_at).toLocaleDateString()
                  : "-"}
              </p>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-black/50 backdrop-blur-sm border border-red-500/20 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">
            Personal Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* Full Name */}
            <div className="sm:col-span-2 md:col-span-1">
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Full Name
              </label>
              {editing ? (
                <input
                  type="text"
                  value={editForm.full_name || ""}
                  onChange={(e) =>
                    handleInputChange("full_name", e.target.value)
                  }
                  className="w-full bg-black/50 border border-red-500/20 text-white rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 text-sm sm:text-base"
                />
              ) : (
                <p className="text-white bg-gray-800/50 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base break-words">
                  {profile?.full_name || "Not provided"}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="sm:col-span-2 md:col-span-1">
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Phone Number
              </label>
              {editing ? (
                <input
                  type="tel"
                  value={editForm.phone || ""}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="w-full bg-black/50 border border-red-500/20 text-white rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 text-sm sm:text-base"
                />
              ) : (
                <p className="text-white bg-gray-800/50 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base">
                  {profile?.phone || "Not provided"}
                </p>
              )}
            </div>

            {/* City */}
            <div className="sm:col-span-2 md:col-span-1">
              <label className="block text-gray-300 text-sm font-medium mb-2">
                City
              </label>
              {editing ? (
                <input
                  type="text"
                  value={editForm.city || ""}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  className="w-full bg-black/50 border border-red-500/20 text-white rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 text-sm sm:text-base"
                />
              ) : (
                <p className="text-white bg-gray-800/50 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base">
                  {profile?.city || "Not provided"}
                </p>
              )}
            </div>

            {/* Age */}
            <div className="sm:col-span-2 md:col-span-1">
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Age
              </label>
              {editing ? (
                <input
                  type="number"
                  value={editForm.age || ""}
                  onChange={(e) =>
                    handleInputChange("age", Number(e.target.value))
                  }
                  className="w-full bg-black/50 border border-red-500/20 text-white rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 text-sm sm:text-base"
                />
              ) : (
                <p className="text-white bg-gray-800/50 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base">
                  {profile?.age || "Not provided"}
                </p>
              )}
            </div>

            {/* Gender */}
            <div className="sm:col-span-2 md:col-span-1">
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Gender
              </label>
              {editing ? (
                <select
                  value={editForm.gender || ""}
                  onChange={(e) => handleInputChange("gender", e.target.value)}
                  className="w-full bg-black/50 border border-red-500/20 text-white rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 text-sm sm:text-base"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                <p className="text-white bg-gray-800/50 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base">
                  {profile?.gender || "Not provided"}
                </p>
              )}
            </div>

            {/* Category */}
            <div className="sm:col-span-2 md:col-span-1">
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Category
              </label>
              {editing ? (
                <select
                  value={editForm.category || ""}
                  onChange={(e) =>
                    handleInputChange("category", e.target.value)
                  }
                  className="w-full bg-black/50 border border-red-500/20 text-white rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 text-sm sm:text-base"
                >
                  <option value="">Select Category</option>
                  <option value="Student">Student</option>
                  <option value="Employee">Employee</option>
                  <option value="Employer">Employer</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                <p className="text-white bg-gray-800/50 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base">
                  {profile?.category || "Not provided"}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

