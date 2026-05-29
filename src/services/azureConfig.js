export const azureRuntime = {
  mode: import.meta.env.VITE_AZURE_MODE || 'Mock services',
  tenantId: import.meta.env.VITE_AZURE_TENANT_ID || 'pending-tenant-id',
  clientId: import.meta.env.VITE_AZURE_CLIENT_ID || 'pending-client-id',
  authority:
    import.meta.env.VITE_AZURE_AUTHORITY ||
    'https://login.microsoftonline.com/{tenantId}',
  functionsBaseUrl:
    import.meta.env.VITE_AZURE_FUNCTIONS_BASE_URL ||
    'https://guapitech-functions.azurewebsites.net/api',
  storageAccount: import.meta.env.VITE_AZURE_STORAGE_ACCOUNT || 'guapitechstorage',
  cosmosEndpoint:
    import.meta.env.VITE_AZURE_COSMOS_ENDPOINT ||
    'https://guapitech-cosmos.documents.azure.com:443/',
};

export const msalConfig = {
  auth: {
    clientId: azureRuntime.clientId,
    authority: azureRuntime.authority.replace('{tenantId}', azureRuntime.tenantId),
    redirectUri: '/',
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
};

export const azureServiceMap = [
  {
    name: 'Microsoft Entra ID',
    status: 'Preparado',
    detail: 'Login MSAL listo para conectar clientId y tenantId.',
  },
  {
    name: 'Azure Functions',
    status: 'Mock activo',
    detail: azureRuntime.functionsBaseUrl,
  },
  {
    name: 'Azure Storage / Cosmos DB',
    status: 'Estructura',
    detail: 'Inventario, ventas y recibos pueden persistirse en servicios Azure.',
  },
];
