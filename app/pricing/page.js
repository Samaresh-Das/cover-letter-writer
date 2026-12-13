"use client";

import React, { useState, useEffect } from "react";
import { PricingCard } from "../components/pricing/PricingCard";
import { toast } from "react-hot-toast";
import styles from "../components/pricing/Pricing.module.css";

export default function PricingPage() {
  const [isLoading, setIsLoading] = useState({});
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = () => {
      const savedUser = localStorage.getItem("user");
      if (savedUser) setUser(JSON.parse(savedUser));
    };
    loadUser();
    window.addEventListener("userUpdated", loadUser);
    return () => window.removeEventListener("userUpdated", loadUser);
  }, []);

  // # Preserve the hosted Razorpay checkout flow. Only an item ID is submitted;
  // # the backend remains responsible for price, identity, and payment-link creation.
  const initiateRazorpayPayment = async (itemId) => {
    const cachedUser = localStorage.getItem("user");
    if (!cachedUser) return toast.error("Please login to make a purchase.");

    setIsLoading((prev) => ({ ...prev, [itemId]: true }));
    try {
      const orderRes = await fetch("/api/backend/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        toast.error(orderData.message || "Failed to create order.");
        setIsLoading((prev) => ({ ...prev, [itemId]: false }));
        return;
      }
      if (orderData.paymentLinkUrl) {
        window.location.href = orderData.paymentLinkUrl;
      } else {
        toast.error("Invalid payment link received.");
        setIsLoading((prev) => ({ ...prev, [itemId]: false }));
      }
    } catch (err) {
      console.error("Payment initiation error:", err);
      toast.error("Network error. Please try again.");
    } finally {
      setIsLoading((prev) => ({ ...prev, [itemId]: false }));
    }
  };

  // # RootLayout owns navigation. These are the same five offer definitions and
  // # checkout callbacks; only the presentation and decorative materials change.

  return (
    <div className={styles.pricingPage}>
      <div className={styles.liquidBackdrop} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <main className={styles.main}>
        <div className={styles.hero}>
          <div className={styles.heroGlass} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <h1>Simple, transparent pricing.</h1>
          <p>
            Choose the plan that fits your job search needs. No hidden fees.
          </p>
          <div className={styles.heroRule} aria-hidden="true">
            <span />
          </div>
        </div>
        <section
          className={styles.subscriptionSection}
          aria-labelledby="subscription-heading"
        >
          <div className={styles.sectionHeading}>
            <span aria-hidden="true" />
            <h2 id="subscription-heading">Subscription Plans</h2>
          </div>
          <div className={styles.subscriptionGrid}>
            <PricingCard
              title="Free Plan"
              price={0}
              credits={10}
              isSubscription={true}
              features={[
                "Standard model access",
                "Basic cover letter generation",
                "10 credits reset every month",
                "Standard support",
              ]}
              buttonText={
                !user?.plan || user?.plan === "free"
                  ? "Current Plan"
                  : "Included"
              }
              isCurrentPlan={!user?.plan || user?.plan === "free"}
              onAction={() => {}}
              isPopular={false}
            />
            <PricingCard
              title="Pro Plan"
              price={299}
              credits={200}
              isSubscription={true}
              features={[
                "Access to Premium Models (2x cost)",
                "Priority generation queue",
                "200 credits auto-reset monthly",
                "This is a recurring monthly subscription. You will be billed ₹299 every month until cancelled.",
              ]}
              badge="Recommended"
              buttonText={
                user?.plan === "pro" ? "Current Plan" : "Upgrade to Pro"
              }
              isCurrentPlan={user?.plan === "pro"}
              onAction={() => initiateRazorpayPayment("pro")}
              isPopular={true}
              isLoading={isLoading["pro"]}
            />
          </div>
        </section>
        <section
          className={styles.packsSection}
          aria-labelledby="credits-heading"
        >
          <div className={styles.sectionHeading}>
            <span aria-hidden="true" />
            <h2 id="credits-heading">Need more credits?</h2>
          </div>
          <p className={styles.packsDescription}>
            Buy one-time credit packs. Credits are added instantly and never
            expire.
            <br />
            <strong>1 standard generation = 1 credit.</strong> No hidden
            charges.
          </p>
          <div className={styles.packsGrid}>
            <PricingCard
              title="Starter Pack"
              price={49}
              credits={40}
              features={[
                "40 generations on standard model",
                "Instant delivery",
                "Never expires",
              ]}
              buttonText="Buy Now"
              onAction={() => initiateRazorpayPayment("pack_40")}
              isLoading={isLoading["pack_40"]}
            />
            <PricingCard
              title="Pro Pack"
              price={99}
              credits={100}
              features={[
                "100 generations on standard model",
                "Access to premium models",
                "Never expires",
              ]}
              badge="Most Popular"
              buttonText="Buy Now"
              onAction={() => initiateRazorpayPayment("pack_100")}
              isPopular={true}
              isLoading={isLoading["pack_100"]}
            />
            <PricingCard
              title="Ultra Pack"
              price={199}
              credits={250}
              features={[
                "250 generations on standard model",
                "Best price per credit",
                "Never expires",
              ]}
              badge="Best Value"
              buttonText="Buy Now"
              onAction={() => initiateRazorpayPayment("pack_250")}
              isLoading={isLoading["pack_250"]}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
