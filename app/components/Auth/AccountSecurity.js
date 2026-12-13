import Link from "next/link";
import styles from "./PasswordReset.module.css";

// # Profile links to the same public, inbox-verified recovery flow as the auth
// # forms. Being signed in never bypasses the email verification requirement.
export default function AccountSecurity() {
  return (
    <section
      className={styles.securitySection}
      aria-labelledby="account-security-heading"
    >
      <div>
        <h2 id="account-security-heading">Account security</h2>
        <p>
          Forgot your password? Verify your email with a code, then choose a new
          password.
        </p>
      </div>
      <Link href="/reset-password" className={styles.securityLink}>
        Forgot your password? <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
