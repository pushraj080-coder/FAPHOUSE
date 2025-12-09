export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  requestResourceData?: any;
};

export class FirestorePermissionError extends Error {
  constructor(public context: SecurityRuleContext) {
    const { path, operation, requestResourceData } = context;
    const details = JSON.stringify(
      {
        auth: {
          uid: 'user-id-placeholder',
          token: {
            /* placeholder for user token details */
          },
        },
        method: operation,
        path: `/databases/(default)/documents/${path}`,
        ...(requestResourceData && { resource: { data: requestResourceData } }),
      },
      null,
      2
    );

    super(
      `FirestoreError: Missing or insufficient permissions: The following request was denied by Firestore Security Rules:\n${details}`
    );
    this.name = 'FirestorePermissionError';
  }
}
