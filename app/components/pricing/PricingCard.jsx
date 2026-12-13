import React from "react";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import styles from "./Pricing.module.css";

// # All offer data comes from the pricing page. This component controls visual
// # hierarchy only: price, credit cadence, features, badges, and purchase states
// # retain the same rendering rules and action callbacks as the previous cards.
export const PricingCard = ({
  title,
  price,
  credits,
  features,
  badge,
  buttonText,
  onAction,
  isPopular,
  isSubscription = false,
  isLoading = false,
  isCurrentPlan = false,
}) => {
  // # Pointer position updates CSS variables directly so the reflected glass
  // # highlight follows the cursor without rerendering prices or payment state.
  const moveReflection = (event) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--pointer-x",
      event.clientX - bounds.left + "px",
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      event.clientY - bounds.top + "px",
    );
  };

  return (
    <article
      className={styles.card}
      data-popular={Boolean(isPopular)}
      data-subscription={isSubscription}
      data-free={price === 0}
      data-current={isCurrentPlan}
      onPointerMove={moveReflection}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--pointer-x");
        event.currentTarget.style.removeProperty("--pointer-y");
      }}
    >
      <div className={styles.cardReflection} aria-hidden="true" />
      <div className={styles.cardTop}>
        <h3>{title}</h3>
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>

      <div className={styles.planVisual} aria-hidden="true">
        <div className={styles.liquidLens}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.creditStrata}>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className={styles.priceRow}>
        <span className={styles.price}>
          {price === 0 ? "Free" : "₹" + price}
        </span>
        {isSubscription && price > 0 && (
          <span className={styles.period}>/month</span>
        )}
      </div>
      <div className={styles.creditAllowance}>
        <span className={styles.creditGlyph} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>
          {credits} Credits{" "}
          {isSubscription ? (price === 0 ? "/day" : "/month") : ""}
        </span>
      </div>

      <ul className={styles.features}>
        {features.map((feature, index) => (
          <li key={index}>
            <span className={styles.featureCheck} aria-hidden="true">
              <FaCheck />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onAction}
        disabled={isLoading || isCurrentPlan}
        aria-busy={isLoading}
        aria-label={isLoading ? buttonText + " — opening checkout" : undefined}
        className={styles.action}
      >
        {isLoading ? (
          <span
            className={styles.spinner}
            role="status"
            aria-label="Opening checkout"
          />
        ) : (
          <>
            <span>{buttonText}</span>
            {!isCurrentPlan && <FaArrowRight aria-hidden="true" />}
          </>
        )}
      </button>
    </article>
  );
};
