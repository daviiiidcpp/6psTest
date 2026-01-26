"use client";
import React, { useState } from "react";
import Default from "@/components/icons/Default";
import { useUserStore } from "@/app/store/UserStore"; // Adjust path as needed

export default function ProfileTab() {
  const { formData, updateFormData } = useUserStore();
  const userId = "qvcr5a3pkxza"; // TODO: Get from auth session

  const [touched, setTouched] = useState({
    username: false,
    email: false,
  });
  // Dialog state
  const [showDialog, setShowDialog] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Dialog logic
  const openDialog = () => setShowDialog(true);
  const closeDialog = () => {
    setShowDialog(false);
    setSelectedFile(null);
    setPreviewUrl(null);
  };
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = () => setPreviewUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSavePhoto = async () => {
    if (!selectedFile) return;

    try {
      const formData = new FormData();
      formData.append("avatar", selectedFile);
      formData.append("userId", userId);

      const response = await fetch("/api/upload-avatar", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        alert(`Error: ${error.error || "Failed to upload avatar"}`);
        return;
      }

      const data = await response.json();
      console.log("Avatar uploaded, URL:", data.url);
      updateFormData("profilePicture", data.url);
      closeDialog();
    } catch (error) {
      console.error("Error uploading avatar:", error);
      alert("Failed to upload avatar. Please try again.");
    }
  };

  const handleRemovePicture = () => {
    updateFormData("profilePicture", "");
  };

  const handleBlur = (field: "username" | "email") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digit characters except +
    const cleaned = value.replace(/[^\d+]/g, "");

    // Format based on length
    if (cleaned.startsWith("+386")) {
      // Slovenian format: +386 XX XXX XXX
      const match = cleaned.match(/^(\+386)(\d{0,2})(\d{0,3})(\d{0,3})$/);
      if (match) {
        const parts = [match[1], match[2], match[3], match[4]].filter(Boolean);
        return parts.join(" ").trim();
      }
    } else if (cleaned.startsWith("+")) {
      // International format with spaces every 3 digits after country code
      const countryCode = cleaned.match(/^\+\d{1,3}/)?.[0] || "";
      const rest = cleaned.slice(countryCode.length);
      const formatted = rest.replace(/(\d{3})(?=\d)/g, "$1 ");
      return `${countryCode} ${formatted}`.trim();
    } else {
      // Local format: XXX XXX XXX
      const match = cleaned.match(/^(\d{0,3})(\d{0,3})(\d{0,3})$/);
      if (match) {
        const parts = [match[1], match[2], match[3]].filter(Boolean);
        return parts.join(" ").trim();
      }
    }

    return cleaned;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    updateFormData("phone", formatted);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    updateFormData(name as keyof typeof formData, value);
  };

  return (
    <div className="space-y-10 p-4 sm:p-10">
      {/* Profile Photo Dialog */}
      {showDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeDialog();
            }
          }}
        >
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md relative mx-4">
            <button
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
              onClick={closeDialog}
              aria-label="Zapri"
            >
              ×
            </button>
            <h3 className="text-lg font-semibold text-slate-900 mb-4 pr-8">
              Izberite profilno fotografijo
            </h3>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="mb-4 w-full text-sm text-slate-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:text-sm file:font-semibold
                file:bg-indigo-50 file:text-indigo-700
                hover:file:bg-indigo-100
                file:cursor-pointer cursor-pointer"
            />
            {selectedFile && previewUrl && (
              <div className="mb-4 flex flex-col items-center">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded-full border-2 border-slate-200"
                />
                <p className="text-xs text-slate-500 mt-2">
                  {selectedFile.name}
                </p>
              </div>
            )}
            <div className="flex gap-3 justify-end">
              <button
                className="px-4 py-2 bg-red-100 rounded-lg hover:bg-red-200 transition-colors text-red-700"
                onClick={closeDialog}
              >
                <p>Prekliči</p>
              </button>
              <button
                className="px-4 py-2 bg-[#7EAAD3] text-white rounded-lg hover:bg-[#6999c2] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleSavePhoto}
                disabled={!selectedFile}
              >
                <p>Shrani</p>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Splošno Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">Splošno</h2>
        {/* Profile Picture */}
        <div className="flex flex-col items-center justify-start space-y-4 md:flex-row md:items-center md:space-y-0 md:space-x-8">
          <div
            onClick={openDialog}
            className="w-[120px] h-[120px] flex-shrink-0 rounded-full overflow-hidden border border-slate-300 cursor-pointer"
          >
            {formData.profilePicture ? (
              <img
                key={formData.profilePicture}
                src={formData.profilePicture}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-200">
                <Default className="w-full h-full" />
              </div>
            )}
          </div>
          <div className="w-full md:max-w-[400px]">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Uporabniško ime
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              onBlur={() => handleBlur("username")}
              required
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-[#F4F4F4] text-[#A3A3A3] ${
                touched.username && !formData.username.trim()
                  ? "border-red-500"
                  : "border-slate-300"
              }`}
              placeholder="Enter username"
            />
            {touched.username && !formData.username.trim() && (
              <p className="text-red-500 text-sm mt-1">
                Uporabniško ime je obvezno
              </p>
            )}
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Ime
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-[#F4F4F4] text-[#A3A3A3]"
              placeholder="Vnesite ime"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Priimek
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-[#F4F4F4] text-[#A3A3A3]"
              placeholder="Vnesite priimek"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Naslov
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-[#F4F4F4] text-[#A3A3A3]"
              placeholder="Vnesite naslov"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Telefonska številka
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handlePhoneChange}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-[#F4F4F4] text-[#A3A3A3]"
              placeholder="+386 XX XXX XXX"
            />
          </div>
        </div>
      </div>

      {/* Security Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          Varnost
        </h2>

        {/* Email Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-800">Email naslov</h3>
          <p className="text-slate-800">Spremenite svoj email naslov</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Trenutni email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur("email")}
                required
                readOnly
                className={`w-full px-4 py-3 border rounded-lg  outline-none transition-all bg-[#F4F4F4] text-[#A3A3A3] read-only `}
                placeholder="Vnesite email"
              />
              {touched.email && !formData.email.trim() && (
                <p className="text-red-500 text-sm mt-1">Email je obvezen</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Nov email
              </label>
              <input
                type="email"
                name="newEmail"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-[#F4F4F4] text-[#A3A3A3]"
                placeholder="Vnesite nov email"
              />
            </div>
          </div>
        </div>

        {/* Password Section */}
        <div className="space-y-4 pt-6 border-t border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800">Geslo</h3>
          <p className="text-slate-800">Spremenite svoje geslo</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Trenutno geslo
              </label>
              <input
                type="password"
                className="w-full px-4 outline-none py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-[#F4F4F4] text-[#A3A3A3]"
                placeholder="Vnesite trenutno geslo"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Novo geslo
              </label>
              <input
                type="password"
                className="w-full px-4 outline-none py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-[#F4F4F4] text-[#A3A3A3]"
                placeholder="Vnesite novo geslo"
              />
            </div>

            <div className="lg:col-span-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Potrdi novo geslo
              </label>
              <input
                type="password"
                className="w-full px-4 outline-none py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-[#F4F4F4] text-[#A3A3A3]"
                placeholder="Ponovite novo geslo"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
