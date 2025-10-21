// Global type declarations for the application

declare global {
  interface Window {
    gtag: (
      command: string,
      action: string,
      parameters?: {
        event_category?: string;
        event_label?: string;
        event_location?: string;
        value?: number;
      }
    ) => void;
  }
}

export {};