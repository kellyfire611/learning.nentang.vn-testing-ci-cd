export const AUTH_COOKIE_NAME = "product-demo-session";
export const AUTH_COOKIE_VALUE = "authenticated";
export const DEMO_EMAIL = "admin@example.com";
export const DEMO_PASSWORD = "123456";

export function validateDemoCredentials(email: string, password: string) {
  return email === DEMO_EMAIL && password === DEMO_PASSWORD;
}