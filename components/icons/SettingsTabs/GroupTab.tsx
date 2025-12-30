"use client";
import React, { useState, Fragment } from "react";
import { MoreVertical, UserPlus, ChevronDown } from "lucide-react";
import { Menu, Transition } from "@headlessui/react";
import Default from "@/components/icons/Default";
import { useGroupStore } from "@/app/store/GroupStore";
import { useUserStore } from "@/app/store/UserStore";

type Role = "owner" | "admin" | "member";

interface RoleDropdownProps {
  role: Role;
  editable: boolean;
  onChange: (role: Role) => void;
}
function RoleDropdown({ role, editable, onChange }: RoleDropdownProps) {
  const roleColors: Record<Role, string> = {
    owner: "bg-red-500 text-white",
    admin: "bg-yellow-400 text-white",
    member: "bg-slate-200 text-slate-700",
  };

  const fixedWidth = "w-28"; // adjust to match grid/cell width

  if (!editable) {
    return (
      <span
        className={`inline-block ${fixedWidth} px-3 py-1 rounded-md text-sm font-medium text-center ${roleColors[role]}`}
      >
        {role === "owner" ? "Lastnik" : role === "admin" ? "Admin" : "Član"}
      </span>
    );
  }

  return (
    <Menu as="div" className={`relative inline-block text-left ${fixedWidth}`}>
      <Menu.Button
        className={`inline-flex items-center justify-center relative ${fixedWidth} px-3 py-1 rounded-md text-sm font-medium cursor-pointer ${roleColors[role]} hover:brightness-90 transition`}
      >
        {/* Centered text */}
        <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {role === "admin" ? "Admin" : "Član"}
        </span>
        {/* Arrow on the right */}
        <ChevronDown className="ml-auto w-4 h-4 z-0" />
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items
          className={`${fixedWidth} absolute right-0 mt-1 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50`}
        >
          <div className="py-1">
            {["admin", "member"].map((r) => (
              <Menu.Item key={r} as={Fragment}>
                {({ active }) => (
                  <button
                    onClick={() => onChange(r as Role)}
                    className={`${
                      active ? "bg-slate-100" : ""
                    } w-full text-center px-3 py-1 text-sm text-slate-700`}
                  >
                    {r === "admin" ? "Admin" : "Član"}
                  </button>
                )}
              </Menu.Item>
            ))}
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
}

export default function GroupTab() {
  const groupName = useGroupStore((state) => state.groupName);
  const setGroupName = useGroupStore((state) => state.setGroupName);

  const groupPicture = useGroupStore((state) => state.groupPicture);
  const setGroupPicture = useGroupStore((state) => state.setGroupPicture);

  const description = useGroupStore((state) => state.description);
  const setDescription = useGroupStore((state) => state.setDescription);

  const groupMembers = useGroupStore((state) => state.members);
  const addMember = useGroupStore((state) => state.addMember);

  const currentUserRole = useUserStore((state) =>
    state.formData.groupRole === "owner"
      ? "owner"
      : state.formData.groupRole === "admin"
      ? "admin"
      : "member"
  );

  const [currentGroupName, setCurrentGroupName] = useState(groupName);
  const [currentGroupPicture, setCurrentGroupPicture] = useState(groupPicture);
  const [currentDescription, setCurrentDescription] = useState(description);

  const [openMemberId, setOpenMemberId] = useState<string | null>(null);
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const toggleMember = (memberId: string) => {
    setOpenMemberId((prev) => (prev === memberId ? null : memberId));
  };

  const handleAddMember = () => {
    const dummyData = [
      { name: "Ana Novak", username: "ana.novak" },
      { name: "Marko Horvat", username: "marko.h" },
      { name: "Petra Krajnc", username: "petra_k" },
      { name: "Luka Zupan", username: "luka.z" },
      { name: "Nina Kovač", username: "nina.kovac" },
    ];
    const roles: Role[] = ["owner", "admin", "member"];
    const randomData = dummyData[Math.floor(Math.random() * dummyData.length)];
    const randomRole = roles[Math.floor(Math.random() * roles.length)];
    const newMember = {
      id: Date.now().toString(),
      name: randomData.name,
      username: randomData.username,
      email: `${randomData.username}@example.com`,
      role: randomRole,
    };
    addMember(newMember);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) setPreviewUrl(event.target.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSavePhoto = () => {
    if (previewUrl) {
      setGroupPicture(previewUrl);
      closeDialog();
    }
  };

  const closeDialog = () => {
    setShowImageDialog(false);
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  const handleRoleChange = (memberId: string, newRole: Role) => {
    useGroupStore
      .getState()
      .updateMemberRole(memberId, newRole, currentUserRole);
  };

  return (
    <div className="space-y-10 p-4 sm:p-10">
      {/* Group Info */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-900">Skupina</h2>
        <div className="flex flex-col items-center md:flex-row md:items-center md:space-x-8 space-y-4 md:space-y-0">
          <div
            className="w-[120px] h-[120px] flex-shrink-0 rounded-full overflow-hidden border border-slate-300 cursor-pointer"
            onClick={() => setShowImageDialog(true)}
          >
            {groupPicture ? (
              <img
                src={groupPicture}
                alt="Group"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-200">
                <Default className="w-full h-full" />
              </div>
            )}
          </div>

          <div className="w-full md:min-w-[300px] lg:min-w-[400px]">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Ime skupine
            </label>
            <input
              type="text"
              value={currentGroupName}
              onChange={(e) => {
                setCurrentGroupName(e.target.value);
                setGroupName(e.target.value);
              }}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-[#F4F4F4] text-[#A3A3A3]"
              placeholder="Vnesite ime skupine"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Opis
          </label>
          <textarea
            value={currentDescription}
            onChange={(e) => {
              setCurrentDescription(e.target.value);
              setDescription(e.target.value);
            }}
            rows={4}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-[#F4F4F4] text-[#A3A3A3] resize-none"
            placeholder="Opis"
          />
        </div>
      </div>

      {/* Members Section */}
      <div className="space-y-6 p-6 border border-slate-200 rounded-xl">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">
            Člani skupine
          </h3>
          <button
            onClick={handleAddMember}
            className="flex items-center gap-2 px-4 py-2 bg-[#7EAAD3] hover:bg-[#6999c2] text-white font-medium rounded-lg transition-colors text-sm"
          >
            <UserPlus className="w-4 h-4" />
            Dodaj člana
          </button>
        </div>

        {groupMembers.length === 0 ? (
          <div className="flex items-center justify-center py-0 text-slate-500">
            <p className="text-xl">¯\_(ツ)_/¯</p>
          </div>
        ) : (
          <div className="space-y-2">
            {/* Desktop header row */}
            <div className="hidden min-[1200px]:grid grid-cols-[1fr_1fr_1fr_120px_50px] gap-4 px-4 py-2 text-sm font-bold text-black">
              <span className="text-center border-r border-slate-300">Ime</span>
              <span className="text-center border-r border-slate-300">
                Uporabniško ime
              </span>
              <span className="text-center border-r border-slate-300">
                Mail
              </span>
              <span className="text-center border-r border-slate-300">
                Vloga
              </span>
              <span className="text-center">Možnosti</span>
            </div>

            {groupMembers.map((member) => {
              const isExpanded = openMemberId === member.id;
              const editable =
                currentUserRole === "owner" ||
                (currentUserRole === "admin" && member.role === "member");
              return (
                <div
                  key={member.id}
                  className="min-[1200px]:grid min-[1200px]:grid-cols-[1fr_1fr_1fr_120px_50px] min-[1200px]:gap-4 min-[1200px]:items-center flex flex-col gap-2 bg-slate-100 rounded-lg p-2 min-[1200px]:py-4 overflow-visible"
                >
                  {/* Desktop layout */}
                  <p className="hidden min-[1200px]:block text-sm text-black truncate text-center">
                    {member.name}
                  </p>
                  <p className="hidden min-[1200px]:block text-sm text-black truncate text-center">
                    {member.username}
                  </p>
                  <p className="hidden min-[1200px]:block text-sm text-black truncate text-center">
                    {member.email}
                  </p>
                  <div className="hidden min-[1200px]:block text-center mr-7">
                    <RoleDropdown
                      role={member.role}
                      editable={editable && member.role !== "owner"}
                      onChange={(r) => handleRoleChange(member.id, r)}
                    />
                  </div>

                  <div className="hidden min-[1200px]:flex justify-center">
                    {editable && (
                      <button
                        className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                        title="Možnosti"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                  {/* Mobile layout */}
                  <div className="min-[1200px]:hidden bg-slate-100 rounded-lg">
                    <div
                      className="w-full flex items-center px-2 py-2 bg-slate-100 rounded cursor-pointer"
                      onClick={() => toggleMember(member.id)}
                    >
                      <ChevronDown
                        className={`w-5 h-5 text-slate-600 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                      <p className="flex-1 text-left text-black font-semibold ml-2">
                        {member.name}
                      </p>
                      {editable && (
                        <button
                          className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                          title="Možnosti"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      )}
                    </div>

                    {isExpanded && (
                      <div className="pt-2 space-y-2 border-t border-slate-200 mt-2 px-4 pb-4">
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-slate-500">
                            Uporabniško ime:
                          </p>
                          <p className="text-sm text-slate-700">
                            @{member.username}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-slate-500">Email:</p>
                          <p className="text-sm text-slate-700">
                            {member.email}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-slate-500">Vloga:</p>
                          <RoleDropdown
                            role={member.role}
                            editable={editable && member.role !== "owner"}
                            onChange={(r) => handleRoleChange(member.id, r)}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Image Modal */}
      {showImageDialog && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50">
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
    </div>
  );
}
