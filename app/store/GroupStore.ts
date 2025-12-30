// stores/groupStore.ts
import { create } from 'zustand';

export type GroupMember = {
  id: string;
  name: string;
  username: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  avatar?: string;
};

interface GroupState {
  groupName: string;
  groupPicture: string;
  description: string;
  members: GroupMember[];
  currentUserRole: 'owner' | 'admin' | 'member';

  // Actions
  setGroupName: (name: string) => void;
  setGroupPicture: (picture: string) => void;
  setDescription: (description: string) => void;
  setMembers: (members: GroupMember[]) => void;
  addMember: (member: GroupMember) => void;
  removeMember: (memberId: string) => void;
  setCurrentUserRole: (role: 'owner' | 'admin' | 'member') => void;
  updateMemberRole: (memberId: string, newRole: 'owner' | 'admin' | 'member') => void;
}

export const useGroupStore = create<GroupState>((set) => ({
  groupName: '',
  groupPicture: '',
  description: '',
  members: [],
  currentUserRole: 'owner',

  setGroupName: (name) => set({ groupName: name }),
  setGroupPicture: (picture) => set({ groupPicture: picture }),
  setDescription: (description) => set({ description }),
  setMembers: (members) => set({ members }),
  addMember: (member) => set((state) => ({ members: [...state.members, member] })),
  removeMember: (memberId) =>
    set((state) => ({ members: state.members.filter((m) => m.id !== memberId) })),
  setCurrentUserRole: (role) => set({ currentUserRole: role }),

  // ✅ Update member role
  updateMemberRole: (memberId, newRole) =>
    set((state) => ({
      members: state.members.map((m) => (m.id === memberId ? { ...m, role: newRole } : m)),
    })),
}));
