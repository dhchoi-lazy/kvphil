// Define your models here.

export interface Model {
  id: string;
  label: string;
  apiIdentifier: string;

  description: string;
}

export const models: Array<Model> = [
  {
    id: "gemini-3-flash-preview",
    label: "Gemini 3 Flash",
    apiIdentifier: "gemini-3-flash-preview",

    description: "Fast and efficient model for general tasks",
  },
] as const;

export const DEFAULT_MODEL_NAME: string = "gemini-3-flash-preview";
