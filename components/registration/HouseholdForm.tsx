import FormField from '@/components/ui/FormField';
import StepperField from '@/components/ui/StepperField';

export default function HouseholdForm({
  formData,
  setFormData,
}: any) {
  return (
    <>
      <FormField
        label="House Number"
        value={formData.houseNumber}
      />

      <FormField
        label="Surname"
        value={formData.surname}
      />

      <FormField
        label="Head of Household"
        value={formData.headOfHousehold}
      />

      <FormField
        label="Phone Number"
        value={formData.phoneNumber}
      />

      <StepperField
        label="Occupants"
        value={formData.occupants}
        onChange={(value) =>
          setFormData({
            ...formData,
            occupants: value,
          })
        }
      />
    </>
  );
}