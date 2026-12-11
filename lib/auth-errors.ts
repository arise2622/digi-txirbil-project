const authErrorTranslations = [
  {
    match: "Invalid login credentials",
    message: "El correo electrónico o la contraseña no son correctos.",
  },
  {
    match: "Email not confirmed",
    message: "Debes confirmar tu correo electrónico antes de iniciar sesión.",
  },
  {
    match: "User already registered",
    message: "Este correo electrónico ya está registrado.",
  },
  {
    match: "Password should be at least",
    message: "La contraseña debe tener al menos 6 caracteres.",
  },
  {
    match: "Signup requires a valid password",
    message: "El registro requiere una contraseña válida.",
  },
  {
    match: "Email rate limit exceeded",
    message: "Has superado el límite de solicitudes. Espera unos minutos.",
  },
  {
    match: "For security purposes",
    message:
      "Por seguridad, debes esperar unos minutos antes de volver a solicitarlo.",
  },
  {
    match: "Invalid or expired OTP",
    message: "El enlace de confirmación no es válido o ha caducado.",
  },
  {
    match: "No token hash or type",
    message: "Falta el código de confirmación o el tipo.",
  },
] as const;

export function translateAuthError(message: string): string {
  const translation = authErrorTranslations.find(({ match }) =>
    message.includes(match),
  );

  return translation?.message ?? "Se ha producido un error. Inténtalo de nuevo.";
}
