
export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  sources?: Source[];
}

export interface Source {
  type: 'web' | 'maps';
  title: string;
  uri: string;
}

export interface GeolocationState {
  loading: boolean;
  location: {
    latitude: number;
    longitude: number;
  } | null;
  error: string | null;
}
