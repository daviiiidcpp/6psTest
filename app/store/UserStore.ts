import { create } from 'zustand';
import { persist } from 'zustand/middleware';
  
interface UserFormData {
  username: string;
  email: string;
  fullName: string;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  bio: string;
  language: string;
  timezone: string;
  theme: string;
  profilePicture: string | null;
  subscription: string;
  groupRole?: 'owner' | 'admin' | 'member';
}

interface UserStore {
  formData: UserFormData;
  updateFormData: (field: keyof UserFormData, value: string | null) => void;
  updateMultipleFields: (fields: Partial<UserFormData>) => void;
  resetFormData: () => void;
}

const initialFormData: UserFormData = {
  username: 'johndoe',
  email: 'john.doe@example.com',
  fullName: 'John Doe',
  firstName: '',
  lastName: '',
  address: '',
  phone: '',
  bio: 'Software developer and tech enthusiast',
  language: 'en',
  timezone: 'UTC',
  theme: 'light',
  profilePicture: null,
  subscription: 'Free',
  groupRole: 'owner',
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      formData: initialFormData,
      
      updateFormData: (field, value) =>
        set((state) => ({
          formData: {
            ...state.formData,
            [field]: value,
          },
        })),
      
      updateMultipleFields: (fields) =>
        set((state) => ({
          formData: {
            ...state.formData,
            ...fields,
          },
        })),
      
      resetFormData: () =>
        set({
          formData: initialFormData,
        }),
    }),
    {
      name: 'user-storage', // name in localStorage
    }
  )
);