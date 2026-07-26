export interface ConfiguratorState {
  queryType: string;
  objectType: string;
  powerSystem: Record<string, string>;
  unknownParameters: boolean;
  scope: string[];
  documentTypes: string[];
  fileNames: string[];
  contact: {
    fullName: string;
    company: string;
    nip: string;
    phone: string;
    email: string;
    location: string;
    plannedDate: string;
    notes: string;
  };
  consentContact: boolean;
  consentPrivacy: boolean;
  consentProcessing: boolean;
  honeypot: string;
}

export const initialConfiguratorState: ConfiguratorState = {
  queryType: "",
  objectType: "",
  powerSystem: {},
  unknownParameters: false,
  scope: [],
  documentTypes: [],
  fileNames: [],
  contact: {
    fullName: "",
    company: "",
    nip: "",
    phone: "",
    email: "",
    location: "",
    plannedDate: "",
    notes: "",
  },
  consentContact: false,
  consentPrivacy: false,
  consentProcessing: false,
  honeypot: "",
};
