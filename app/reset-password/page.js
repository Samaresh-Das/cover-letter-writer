import PasswordResetForm from "../components/Auth/PasswordResetForm";

export const metadata = {
  title: "Reset your password | CovGen",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return <PasswordResetForm />;
}
