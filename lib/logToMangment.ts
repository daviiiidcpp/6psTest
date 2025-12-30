// lib/logtoMgmt.ts
import { createManagementApi } from "@logto/api/management";

if (
  !process.env.LOGTO_TENANT_ID ||
  !process.env.LOGTO_MGMT_CLIENT_ID ||
  !process.env.LOGTO_MGMT_CLIENT_SECRET
) {
  throw new Error("Missing Logto management env variables");
}

// Singleton client
export const { apiClient } = createManagementApi(process.env.LOGTO_TENANT_ID, {
  clientId: process.env.LOGTO_MGMT_CLIENT_ID,
  clientSecret: process.env.LOGTO_MGMT_CLIENT_SECRET,
});
