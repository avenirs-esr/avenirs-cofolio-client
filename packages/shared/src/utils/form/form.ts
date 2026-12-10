/**
 * Retrieves a concatenated error message string from an array of field errors.
 * @param fieldErrors An array of field error messages, which may include undefined values
 * @returns A single string containing all non-empty error messages concatenated with spaces
 */
export function getFormErrorMessage (fieldErrors: (string | undefined)[]): string {
  return fieldErrors.filter(Boolean).map(String).join(' ')
}
