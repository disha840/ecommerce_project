
import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-emerald-50 px-4 py-12">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">

        <div className="mb-8 border-b border-emerald-100 pb-6">
          <h1 className="text-3xl font-bold text-emerald-800">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Last Updated: November 30, 2026
          </p>
          <p className="mt-4 text-gray-600">
            Welcome to QuickKart. Your privacy is important to us.
            This Privacy Policy explains how we collect, use,
            store, and protect your personal information when
            you use our website and services.
          </p>
        </div>

        <div className="space-y-7 text-gray-700">

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              1. Information We Collect
            </h2>
            <p>
              When you use QuickKart, we may collect the following
              information:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Name and email address.</li>
              <li>Phone number and delivery address.</li>
              <li>Order and transaction details.</li>
              <li>Shopping cart and wishlist information.</li>
              <li>Location information for finding nearby stores.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              2. How We Use Your Information
            </h2>
            <p>We use collected information to:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Create and manage customer accounts.</li>
              <li>Process and deliver orders.</li>
              <li>Provide customer support.</li>
              <li>Show products available at nearby stores.</li>
              <li>Send order confirmations and service updates.</li>
              <li>Improve our website and shopping experience.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              3. Location Information
            </h2>
            <p>
              QuickKart may request your location permission to
              identify nearby stores and provide delivery services.
              You can also manually enter your delivery location.
              Location access can be controlled through your
              browser settings.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              4. Cookies and Authentication
            </h2>
            <p>
              We use cookies and similar technologies to maintain
              login sessions, authenticate users, and improve
              website functionality. You can manage cookies
              through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              5. Payment Information
            </h2>
            <p>
              Online payments may be processed through third-party
              payment providers such as Razorpay. Payment
              information is handled according to the payment
              provider's privacy and security policies.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              6. Email and Google Services
            </h2>
            <p>
              QuickKart may use Google services, including Gmail
              API, to send transactional emails such as order
              notifications and account-related communications.
              We do not use this functionality to access customers'
              personal Gmail inboxes.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              7. Sharing of Information
            </h2>
            <p>
              We do not sell your personal information. We may
              share necessary information with service providers
              involved in payment processing, order delivery,
              hosting, and website operations, where required
              to provide our services.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              8. Data Security
            </h2>
            <p>
              We take reasonable measures to protect your
              personal information against unauthorized access,
              alteration, disclosure, or destruction. However,
              no internet-based service can guarantee absolute
              security.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              9. Your Rights
            </h2>
            <p>
              You may request access to, correction of, or
              deletion of your personal information, subject
              to applicable legal requirements. You may also
              contact us with questions about your data.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              10. Third-Party Services
            </h2>
            <p>
              Our website may use third-party services.
              Their handling of information is governed by
              their respective privacy policies. We encourage
              users to review those policies.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              11. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to
              time. Any changes will be published on this page
              with an updated revision date.
            </p>
          </section>

          <section className="rounded-xl bg-emerald-50 p-5">
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              12. Contact Us
            </h2>
            <p>
              If you have questions or concerns regarding
              this Privacy Policy, please contact QuickKart:
            </p>
            <p className="mt-3 font-medium">
              Email: dishagangwar13@gmail.com
            </p>
              <p>Website: QuickKart</p>
          </section>

        </div>

        <div className="mt-10 border-t border-emerald-100 pt-5 text-center text-sm text-gray-500">
          © 2026 QuickKart. All rights reserved.
        </div>

      </div>
    </div>
  );
};

export default PrivacyPolicy;
