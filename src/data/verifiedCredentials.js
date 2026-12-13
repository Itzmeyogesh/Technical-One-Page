export const CREDENTIAL_STORAGE_KEY = "technical-one-credentials";

export const verifiedCredentials = {};

export const credentialIdPattern = /^T1-(?:OFF|CERT)-\d{4}-\d{3}$/;

export function getLocalCredentials() {
  try {
    const stored = window.localStorage.getItem(CREDENTIAL_STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      console.error("Stored Technical One credential registry is not an array.");
      return [];
    }
    return parsed.filter(
      (record) =>
        record &&
        typeof record.credentialId === "string" &&
        credentialIdPattern.test(record.credentialId)
    );
  } catch (error) {
    console.error("Unable to read the local credential registry.", error);
    return [];
  }
}

export function findCredential(credentialId) {
  if (!credentialIdPattern.test(credentialId)) return null;
  const registeredCredential = verifiedCredentials[credentialId];
  if (registeredCredential) return { ...registeredCredential, source: "Technical One registry" };
  const localCredential = getLocalCredentials().find(
    (record) => record.credentialId === credentialId
  );
  return localCredential ? { ...localCredential, source: "This browser's issued-record registry" } : null;
}

export function saveLocalCredential(record) {
  if (!credentialIdPattern.test(record.credentialId)) {
    throw new Error("Credential ID format is invalid.");
  }
  const credentials = getLocalCredentials();
  const updated = [
    ...credentials.filter((item) => item.credentialId !== record.credentialId),
    record,
  ];
  window.localStorage.setItem(CREDENTIAL_STORAGE_KEY, JSON.stringify(updated));
}
