/** Empty is an editable draft; zero is allowed only for quantities such as experience. */
export function allowsNumericInput(value: string, allowZero: boolean) {
  return (
    value === "" ||
    (/^\d+(?:\.\d*)?$/.test(value) &&
      (allowZero ? Number(value) >= 0 : Number(value) > 0))
  );
}
