export interface TravelEntry {
  id: string;
  imageUri: string;
  address: string;
  latitude: number;
  longitude: number;
  createdAt: string;
  note?: string;
}

export type RootStackParamList = {
  Home: undefined;
  AddEntry: undefined;
};