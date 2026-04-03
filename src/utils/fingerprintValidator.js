// Validate range (1–127)
export const isValidFingerprintId = (id) => {
  const num = Number(id);
  return num >= 1 && num <= 127;
};

// Check duplicates inside student list
export const isDuplicateFingerprint = (students, id, currentId) => {
  return students.some(
    (s) =>
      Number(s.fingerprintId) === Number(id) &&
      s.id !== currentId
  );
};