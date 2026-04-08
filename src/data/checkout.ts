export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const checkoutData = {
  validInfo: { firstName: 'John', lastName: 'Doe', postalCode: '12345' } as CheckoutInfo,
  alternateInfo: { firstName: 'Jane', lastName: 'Smith', postalCode: '90210' } as CheckoutInfo,

  errorMessages: {
    firstNameRequired: 'First Name is required',
    lastNameRequired: 'Last Name is required',
    postalCodeRequired: 'Postal Code is required',
  },

  successMessages: {
    orderComplete: 'Thank you for your order!',
  },
} as const;
