import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  ClaimFormData,
  FormMeta,
  ThirdParty,
  DriverDetails,
  UploadedDocument,
} from "./types";
import { createInitialFormData, createInitialMeta } from "./initialState";

interface ClaimStore {
  formData: ClaimFormData;
  meta: FormMeta;
  errors: Record<string, string>;

  updateField: <K extends keyof ClaimFormData>(
    field: K,
    value: ClaimFormData[K]
  ) => void;
  updateFields: (partial: Partial<ClaimFormData>) => void;

  addThirdParty: () => void;
  updateThirdParty: (index: number, data: Partial<ThirdParty>) => void;
  removeThirdParty: (index: number) => void;

  setDriver: (driver: DriverDetails | null) => void;
  updateDriver: (data: Partial<DriverDetails>) => void;

  addDocument: (doc: UploadedDocument) => void;
  removeDocument: (index: number) => void;

  setCurrentStep: (step: number) => void;
  markStepComplete: (step: number) => void;

  setErrors: (errors: Record<string, string>) => void;
  clearErrors: () => void;
  clearFieldError: (field: string) => void;

  resetForm: () => void;
}

export const useClaimStore = create<ClaimStore>()(
  persist(
    (set, get) => ({
      formData: createInitialFormData(),
      meta: createInitialMeta(),
      errors: {},

      updateField: (field, value) => {
        set((state) => ({
          formData: { ...state.formData, [field]: value },
          meta: { ...state.meta, lastSavedAt: new Date().toISOString() },
        }));
        const { errors } = get();
        if (errors[field]) {
          const rest = { ...errors };
          delete rest[field];
          set({ errors: rest });
        }
      },

      updateFields: (partial) =>
        set((state) => ({
          formData: { ...state.formData, ...partial },
          meta: { ...state.meta, lastSavedAt: new Date().toISOString() },
        })),

      addThirdParty: () =>
        set((state) => ({
          formData: {
            ...state.formData,
            thirdParties: [
              ...state.formData.thirdParties,
              {
                firstName: "",
                lastName: "",
                plateNumber: "",
                licenseNumber: "",
                damageDescription: "",
              },
            ],
          },
          meta: { ...state.meta, lastSavedAt: new Date().toISOString() },
        })),

      updateThirdParty: (index, data) =>
        set((state) => {
          const updated = [...state.formData.thirdParties];
          updated[index] = { ...updated[index], ...data };
          return {
            formData: { ...state.formData, thirdParties: updated },
            meta: { ...state.meta, lastSavedAt: new Date().toISOString() },
          };
        }),

      removeThirdParty: (index) =>
        set((state) => ({
          formData: {
            ...state.formData,
            thirdParties: state.formData.thirdParties.filter(
              (_, i) => i !== index
            ),
          },
          meta: { ...state.meta, lastSavedAt: new Date().toISOString() },
        })),

      setDriver: (driver) =>
        set((state) => ({
          formData: { ...state.formData, driver },
          meta: { ...state.meta, lastSavedAt: new Date().toISOString() },
        })),

      updateDriver: (data) =>
        set((state) => {
          const current = state.formData.driver ?? {
            firstName: "",
            lastName: "",
            idNumber: "",
            birthDate: "",
            phone: "",
          };
          return {
            formData: {
              ...state.formData,
              driver: { ...current, ...data },
            },
            meta: { ...state.meta, lastSavedAt: new Date().toISOString() },
          };
        }),

      addDocument: (doc) =>
        set((state) => ({
          formData: {
            ...state.formData,
            documents: [...state.formData.documents, doc],
          },
          meta: { ...state.meta, lastSavedAt: new Date().toISOString() },
        })),

      removeDocument: (index) =>
        set((state) => ({
          formData: {
            ...state.formData,
            documents: state.formData.documents.filter((_, i) => i !== index),
          },
          meta: { ...state.meta, lastSavedAt: new Date().toISOString() },
        })),

      setCurrentStep: (step) =>
        set((state) => ({
          meta: { ...state.meta, currentStep: step },
        })),

      markStepComplete: (step) =>
        set((state) => ({
          meta: {
            ...state.meta,
            completedSteps: state.meta.completedSteps.includes(step)
              ? state.meta.completedSteps
              : [...state.meta.completedSteps, step],
          },
        })),

      setErrors: (errors) => set({ errors }),
      clearErrors: () => set({ errors: {} }),
      clearFieldError: (field) =>
        set((state) => {
          const rest = { ...state.errors };
          delete rest[field];
          return { errors: rest };
        }),

      resetForm: () =>
        set({
          formData: createInitialFormData(),
          meta: createInitialMeta(),
          errors: {},
        }),
    }),
    {
      name: "claim-form-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        formData: state.formData,
        meta: state.meta,
      }),
    }
  )
);
