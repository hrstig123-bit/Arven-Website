"use client";

import { useId, useState, type FormEvent } from "react";

import {
  CheckoutSelectField,
  CheckoutTextField,
} from "@/components/checkout/CheckoutField";
import { Button } from "@/components/ui/Button";
import {
  shippingMarkets,
  shippingMarketsStatus,
} from "@/lib/shipping-markets";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+]?[\d\s().-]{7,20}$/;

type CheckoutFields = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  country: string;
  address: string;
  apartment: string;
  postalCode: string;
  city: string;
};

type FieldKey = keyof CheckoutFields;
type FieldErrors = Partial<Record<FieldKey, string>>;

const emptyFields: CheckoutFields = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  country: "",
  address: "",
  apartment: "",
  postalCode: "",
  city: "",
};

function validate(fields: CheckoutFields): FieldErrors {
  const errors: FieldErrors = {};
  const email = fields.email.trim();
  const firstName = fields.firstName.trim();
  const lastName = fields.lastName.trim();
  const phone = fields.phone.trim();
  const country = fields.country.trim();
  const address = fields.address.trim();
  const postalCode = fields.postalCode.trim();
  const city = fields.city.trim();

  if (!email) errors.email = "Enter an email address.";
  else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!firstName) errors.firstName = "Enter a first name.";
  if (!lastName) errors.lastName = "Enter a last name.";

  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = "Enter a valid phone number, or leave this blank.";
  }

  if (!country) errors.country = "Select a country.";
  else if (!shippingMarkets.some((market) => market.code === country)) {
    errors.country = "Select a country from the list.";
  }

  if (!address) errors.address = "Enter a street address.";
  if (!postalCode) errors.postalCode = "Enter a postal code.";
  if (!city) errors.city = "Enter a city.";

  return errors;
}

/**
 * Frontend-only checkout preparation form.
 * Never transmits data — submit is blocked; place-order CTA stays disabled.
 */
export function CheckoutForm() {
  const formId = useId();
  const [fields, setFields] = useState<CheckoutFields>(emptyFields);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>(
    {},
  );
  const [reviewed, setReviewed] = useState(false);

  const setField = (key: FieldKey, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setReviewed(false);
  };

  const markTouched = (key: FieldKey) => {
    setTouched((current) => ({ ...current, [key]: true }));
    setErrors((current) => {
      const next = validate(fields);
      const updated = { ...current };
      if (next[key]) updated[key] = next[key];
      else delete updated[key];
      return updated;
    });
  };

  const showError = (key: FieldKey) =>
    touched[key] || reviewed ? errors[key] : undefined;

  const onReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Local validation only — nothing is sent or stored.
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    setTouched(
      Object.fromEntries(
        (Object.keys(emptyFields) as FieldKey[]).map((key) => [key, true]),
      ) as Record<FieldKey, boolean>,
    );
    setReviewed(true);
  };

  const hasBlockingErrors = Object.keys(validate(fields)).length > 0;

  return (
    <form noValidate onSubmit={onReview} className="space-y-10">
      <section aria-labelledby={`${formId}-contact`}>
        <h2 id={`${formId}-contact`} className="eyebrow text-champagne">
          Contact
        </h2>
        <p className="type-caption mt-3 max-w-md text-ivory/50">
          Prepared for a future checkout. Details stay in this browser session
          only and are never submitted.
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <CheckoutTextField
              id={`${formId}-email`}
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={fields.email}
              error={showError("email")}
              onChange={(event) => setField("email", event.target.value)}
              onBlur={() => markTouched("email")}
            />
          </div>
          <CheckoutTextField
            id={`${formId}-first-name`}
            label="First name"
            name="firstName"
            autoComplete="given-name"
            value={fields.firstName}
            error={showError("firstName")}
            onChange={(event) => setField("firstName", event.target.value)}
            onBlur={() => markTouched("firstName")}
          />
          <CheckoutTextField
            id={`${formId}-last-name`}
            label="Last name"
            name="lastName"
            autoComplete="family-name"
            value={fields.lastName}
            error={showError("lastName")}
            onChange={(event) => setField("lastName", event.target.value)}
            onBlur={() => markTouched("lastName")}
          />
          <div className="sm:col-span-2">
            <CheckoutTextField
              id={`${formId}-phone`}
              label="Phone number"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              optional
              value={fields.phone}
              error={showError("phone")}
              onChange={(event) => setField("phone", event.target.value)}
              onBlur={() => markTouched("phone")}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby={`${formId}-delivery`}>
        <h2 id={`${formId}-delivery`} className="eyebrow text-champagne">
          Delivery
        </h2>
        <p className="type-caption mt-3 max-w-md text-ivory/50">
          {shippingMarketsStatus === "placeholder"
            ? "Shipping markets are not confirmed. The country list below is a placeholder for layout testing only."
            : "Enter a delivery address."}
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <CheckoutSelectField
              id={`${formId}-country`}
              label="Country"
              name="country"
              autoComplete="country"
              value={fields.country}
              error={showError("country")}
              onChange={(event) => setField("country", event.target.value)}
              onBlur={() => markTouched("country")}
            >
              <option value="">Select a country</option>
              {shippingMarkets.map((market) => (
                <option key={market.code} value={market.code}>
                  {market.name}
                </option>
              ))}
            </CheckoutSelectField>
          </div>
          <div className="sm:col-span-2">
            <CheckoutTextField
              id={`${formId}-address`}
              label="Address"
              name="address"
              autoComplete="street-address"
              value={fields.address}
              error={showError("address")}
              onChange={(event) => setField("address", event.target.value)}
              onBlur={() => markTouched("address")}
            />
          </div>
          <div className="sm:col-span-2">
            <CheckoutTextField
              id={`${formId}-apartment`}
              label="Apartment / additional"
              name="apartment"
              autoComplete="address-line2"
              optional
              value={fields.apartment}
              error={showError("apartment")}
              onChange={(event) => setField("apartment", event.target.value)}
              onBlur={() => markTouched("apartment")}
            />
          </div>
          <CheckoutTextField
            id={`${formId}-postal`}
            label="Postal code"
            name="postalCode"
            autoComplete="postal-code"
            value={fields.postalCode}
            error={showError("postalCode")}
            onChange={(event) => setField("postalCode", event.target.value)}
            onBlur={() => markTouched("postalCode")}
          />
          <CheckoutTextField
            id={`${formId}-city`}
            label="City"
            name="city"
            autoComplete="address-level2"
            value={fields.city}
            error={showError("city")}
            onChange={(event) => setField("city", event.target.value)}
            onBlur={() => markTouched("city")}
          />
        </div>
      </section>

      <section
        aria-labelledby={`${formId}-actions`}
        className="border-t border-ivory/12 pt-8"
      >
        <h2 id={`${formId}-actions`} className="sr-only">
          Checkout actions
        </h2>

        <p
          className="border border-dashed border-champagne/40 bg-graphite/35 px-4 py-3 type-caption text-champagne"
          role="status"
        >
          ARVEN checkout is currently being prepared. No orders or payments can
          be placed yet.
        </p>

        <p className="mt-6 eyebrow text-ivory/55" role="status">
          Checkout coming soon — purchases stay closed.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button type="submit" variant="solid-ivory" arrow={false}>
            Review details
          </Button>
          <Button href="/cart" variant="outline-ivory">
            Return to cart
          </Button>
        </div>

        {reviewed ? (
          <p className="type-caption mt-5 max-w-md text-ivory/55" role="status">
            {hasBlockingErrors
              ? "Please correct the highlighted fields. Nothing was sent."
              : "Your details look complete locally. Nothing was sent or stored — checkout is not open yet, and no order was created."}
          </p>
        ) : (
          <p className="type-caption mt-5 max-w-md text-ivory/45">
            Use Review details to check the form locally. No order is created
            in any environment.
          </p>
        )}
      </section>
    </form>
  );
}
