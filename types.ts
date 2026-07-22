export type Page = 'login' | 'signup' | 'dashboard' | 'image' | 'voice' | 'chat' | 'insurance';

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface ImageRecord {
  src: string;
  timestamp: string;
  analysis: string;
  analysisType: 'skin' | 'eye';
}

export interface VoiceRecord {
  src: string;
  timestamp: string;
  transcription: string;
  analysis?: string;
}

export interface InsuranceDetails {
  user: {
    name: string;
    age: number | null;
    gender: string;
  };
  policy: {
    provider: string;
    policyNumber: string;
    policyType: string;
    startDate: string;
    endDate: string;
    status: 'active' | 'inactive' | 'expired';
  };
  coverage: {
    summary: string;
    deductible: number;
    copay: string;
    networkHospitals: string[];
    coveredServices: string[];
  };
  claims: {
    balance: number;
    history: {
      date: string;
      service: string;
      status: 'Approved' | 'Pending' | 'Denied';
      amount: number;
    }[];
  };
}
