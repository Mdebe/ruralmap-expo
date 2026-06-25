import { useState } from 'react';

export function useRegistration() {
  const [formData, setFormData] =
    useState({
      siteType: '',
      houseNumber: '',
      surname: '',
      headOfHousehold: '',
      phoneNumber: '',
      occupants: 1,
      village: '',
      ward: '',
      latitude: null,
      longitude: null,
      photoUri: '',
    });

  return {
    formData,
    setFormData,
  };
}