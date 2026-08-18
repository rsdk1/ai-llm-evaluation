export function evaluateConsistency(response, expectedAnswer) {
  const normalize = (text) =>
    text
      .toLowerCase()
      .replace(/₀/g, '0')
      .replace(/₁/g, '1')
      .replace(/₂/g, '2')
      .replace(/₃/g, '3')
      .replace(/₄/g, '4')
      .replace(/₅/g, '5')
      .replace(/₆/g, '6')
      .replace(/₇/g, '7')
      .replace(/₈/g, '8')
      .replace(/₉/g, '9')
      .replace(/\s+/g, ' ')
      .trim();

  return normalize(response).includes(
    normalize(expectedAnswer)
  );
}