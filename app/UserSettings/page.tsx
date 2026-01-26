"use client";
import { useState, useEffect } from "react";
import { useUserStore } from "@/app/store/UserStore";
import { useLogto } from "@logto/react";
import {
  LogOut,
  User,
  Users,
  GalleryHorizontal,
  CreditCard,
  ReceiptText,
  ArrowLeft,
  Save,
  Briefcase,
} from "lucide-react";
import ProfileTab from "@/components/icons/SettingsTabs/ProfileTab";
import GroupTab from "@/components/icons/SettingsTabs/GroupTab";
import PlansTab from "@/components/icons/SettingsTabs/PlansTab";
import PaymentTab from "@/components/icons/SettingsTabs/PaymentTab";
import ReceitsTab from "@/components/icons/SettingsTabs/ReceitsTab";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showMenu, setShowMenu] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const subscription = useUserStore((state) => state.formData.subscription);
  const formData = useUserStore((state) => state.formData);
  const { signOut } = useLogto();

  const updateMultipleFields = useUserStore(
    (state) => state.updateMultipleFields,
  );

  const handleSignOut = () => {
    signOut(window.location.origin);
  };

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("/api/user?id=qvcr5a3pkxza");
        const data = await res.json();
        if (data) {
          updateMultipleFields({
            username: data.username || "",
            email: data.primaryEmail || "",
            fullName: data.name || "",
            firstName: data.customData?.firstName || "",
            lastName: data.customData?.lastName || "",
            address: data.customData?.address || "",
            phone: data.primaryPhone || "",
            bio: data.bio || "",
            profilePicture: data.avatar || null,
            subscription: data.customData?.subscription || "Free",
            groupRole: data.customData?.groupRole || "owner",
          });
        }
      } catch (err) {
        console.error("Failed to load user:", err);
      }
    }
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const menuItems = [
    { id: "profile", label: "Uporabnik", icon: User },
    { id: "group", label: "Skupina", icon: Users },
    { id: "plan", label: "Plan", icon: GalleryHorizontal },
    { id: "payment", label: "Plačila", icon: CreditCard },
    { id: "receits", label: "Računi", icon: ReceiptText },
  ];

  const handleTabSelect = (tabId: string) => {
    setActiveTab(tabId);
    setShowMenu(false);
  };

  const handleBack = () => setShowMenu(true);

  const getActiveTabLabel = () => {
    const item = menuItems.find((item) => item.id === activeTab);
    return item?.label || "";
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/user?id=qvcr5a3pkxza", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          fullName: formData.fullName,
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          phone: formData.phone,
          avatar: formData.profilePicture,
          subscription: formData.subscription,
          groupRole: formData.groupRole,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        alert(`Error saving: ${error.error || "Failed to save changes"}`);
        return;
      }

      alert("Spremembe uspešno shranjene!"); // "Changes saved successfully" in Slovenian
    } catch (error) {
      console.error("Error saving user:", error);
      alert("Napaka pri shranjevanju. Poskusite znova."); // "Error saving. Try again." in Slovenian
    } finally {
      setIsSaving(false);
    }
  };

  // Helper for rendering menu buttons consistently
  const renderMenuButton = (item: typeof menuItems[0]) => {
    const Icon = item.icon;
    return (
      <button
        key={item.id}
        onClick={() => handleTabSelect(item.id)}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 w-full ${
          activeTab === item.id
            ? "text-[#7EAAD3] bg-slate-50"
            : "text-black hover:bg-slate-100"
        }`}
      >
        <Icon className="w-5 h-5" />
        <span className="font-medium text-base flex items-center gap-1">
          {item.label}
          {subscription === "Free" && item.id === "group" && (
            <Briefcase
              className="w-5 h-5 text-yellow-500 ml-2"
              strokeWidth={2}
            />
          )}
        </span>
      </button>
    );
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-4 sm:p-6 relative overflow-hidden min-w-0">
      <div className="absolute inset-0 bg-white/30 backdrop-blur-3xl -z-10"></div>
      <div className="relative w-full h-full px-2 sm:px-4 min-[800px]:px-12 flex flex-col">
        {/* Mobile Menu */}
        <div
          className={`flex min-[800px]:hidden bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-4 mb-4 flex-col gap-2 w-full flex-shrink-0 ${
            !showMenu ? "hidden" : ""
          }`}
        >
          {menuItems.map(renderMenuButton)}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-red-600 hover:bg-red-50 w-full"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium text-base">Odjavi se</span>
          </button>
        </div>

        {/* Horizontal Menu */}
        <div className="hidden min-[800px]:flex min-[1301px]:hidden bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-4 mb-4 flex-row items-center justify-between w-full flex-shrink-0">
          <div className="flex w-full gap-2">
            {menuItems.map(renderMenuButton)}
          </div>
          <button
            onClick={handleSignOut}
            className="px-6 py-2.5 border-red-500 text-red-600 font-medium rounded-lg hover:bg-red-50 hover:text-red-700 transition-colors duration-200 flex items-center gap-2 ml-4"
          >
            <LogOut className="w-5 h-5" />
            Odjavi se
          </button>
        </div>

        <div className="flex flex-col min-[1301px]:flex-row gap-4 sm:gap-6 items-start flex-1 min-h-0">
          {/* Vertical Sidebar Menu */}
          <div className="hidden min-[1301px]:flex w-1/5 min-w-[200px] max-w-[250px] h-full flex-col bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-4 flex-shrink-0">
            <nav className="flex flex-col justify-between h-full">
              <div className="flex flex-col gap-1 space-y-1">
                {menuItems.map(renderMenuButton)}
              </div>
              <button
                onClick={handleSignOut}
                className="px-6 py-2.5 border-red-500 text-red-600 font-medium rounded-lg hover:bg-red-50 hover:text-red-700 transition-colors duration-200 flex items-center gap-2 mt-4 justify-center"
              >
                <LogOut className="w-5 h-5" />
                Odjavi se
              </button>
            </nav>
          </div>

          {/* Right Content */}
          <div
            className={`flex-1 w-full min-w-0 h-full flex flex-col ${
              showMenu ? "hidden min-[800px]:flex" : "flex"
            }`}
          >
            <button
              onClick={handleBack}
              className="flex min-[800px]:hidden items-center gap-2 mb-4 px-3 py-2 text-slate-700 hover:text-slate-900 transition-colors flex-shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">{getActiveTabLabel()}</span>
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col flex-1 min-h-0">
              <div className="p-4 sm:p-8 flex-1 overflow-y-auto overflow-x-hidden">
                {activeTab === "profile" && <ProfileTab />}

                {activeTab === "group" && (
                  <div className="relative min-h-[400px]">
                    {subscription === "Free" && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center backdrop-blur-md">
                        <div className="flex flex-col items-center justify-center space-y-6 translate-y-15">
                          <div className="flex justify-center items-center">
                            <Briefcase
                              className="w-12 h-12 text-yellow-500"
                              strokeWidth={2}
                            />
                            <p className="ml-3 text-xl text-yellow-500 font-bold">
                              Poslovni
                            </p>
                          </div>

                          <p className="text-lg font-semibold text-gray-800 leading-relaxed">
                            To je funkcija višjega paketa.
                            <br />
                            Nadgradi in odkleni še več profesionalnih orodij.
                          </p>

                          <button
                            onClick={() => setActiveTab("plan")}
                            className="px-6 py-2.5 bg-[#7EAAD3] text-white font-medium rounded-xl hover:bg-[#6999c2] transition-colors duration-200 shadow-sm"
                          >
                            Nadgradi zdaj
                          </button>
                        </div>
                      </div>
                    )}

                    <div
                      className={`${
                        subscription === "Free"
                          ? "blur-sm pointer-events-none select-none"
                          : ""
                      }`}
                    >
                      <GroupTab />
                    </div>
                  </div>
                )}

                {activeTab === "plan" && <PlansTab />}
                {activeTab === "payment" && <PaymentTab />}
                {activeTab === "receits" && <ReceitsTab />}
              </div>

              <div className="px-4 sm:px-8 py-4 sm:py-6 border-t border-slate-200 bg-white rounded-b-2xl flex-shrink-0">
                <div className="flex justify-end gap-3">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-[#7EAAD3] via-[#93C3EF] to-[#7EAAD3] hover:from-[#6999c2] hover:to-[#6999c2] text-white font-bold rounded-xl shadow-lg transition-all duration-200 border-2 border-[#7EAAD3] focus:outline-none focus:ring-2 focus:ring-[#93C3EF] focus:ring-offset-2"
                  >
                    <Save className="w-5 h-5 drop-shadow" />
                    <span className="tracking-wide text-lg">
                      Shrani spremembe
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
