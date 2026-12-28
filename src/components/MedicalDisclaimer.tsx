export const MEDICAL_DISCLAIMER =
  'Editorial guidance only — not medical or dermatological advice. Consult a licensed dermatologist or clinician before using medical-grade actives or before or after any aesthetic procedure.'

export function MedicalDisclaimer() {
  return (
    <p className="medical-banner" role="note">
      {MEDICAL_DISCLAIMER}
    </p>
  )
}
