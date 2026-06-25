export interface HouseholdRecord {
  id?: number;

  siteType: string;

  houseNumber: string;

  surname: string;

  headOfHousehold: string;

  phoneNumber: string;

  occupants: number;

  village: string;

  ward: string;

  latitude: number | null;

  longitude: number | null;

  photoUri: string;

  createdAt?: string;
}