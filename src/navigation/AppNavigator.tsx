// AppNavigator.tsx
export type RootStackParamList = {
  Login: undefined;
  Onboarding: undefined;
  Main: undefined;
  EditProfile: undefined;
  IntegrationScreen: undefined;
  LeadFormScreen: undefined;
  CreateLeadFormScreen: undefined;
  ClientDetailsScreen: { client: { name: string; added: string; source: string } };
};
