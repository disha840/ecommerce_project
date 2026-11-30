
import React from "react";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-emerald-50 px-4 py-12">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">

        <div className="mb-8 border-b border-emerald-100 pb-6">
          <h1 className="text-3xl font-bold text-emerald-800">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Last Updated: November 30, 2026
          </p>
          <p className="mt-4 text-gray-600">
            Welcome to QuickKart. By accessing or using our
            website and services, you agree to these Terms
            of Service. Please read them carefully.
          </p>
        </div>

        <div className="space-y-7 text-gray-700">

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing QuickKart, creating an account,
              or placing an order, you agree to follow these
              terms and applicable laws.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              2. Account Registration
            </h2>
            <p>
              Users must provide accurate information when
              creating an account. You are responsible for
              maintaining the confidentiality of your login
              credentials and activities performed through
              your account.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              3. Products and Availability
            </h2>
            <p>
              Products displayed on QuickKart are subject
              to availability at the selected store. Product
              descriptions, images, prices, and quantities
              may change without prior notice.
            </p>
            <p className="mt-2">
              We reserve the right to correct pricing errors
              and cancel orders where necessary, subject to
              applicable law and refund obligations.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              4. Orders and Payments
            </h2>
            <p>
              Orders can be placed through the QuickKart
              website using the payment methods made
              available at checkout, including Cash on
              Delivery or online payment where supported.
            </p>
            <p className="mt-2">
              An order may be subject to confirmation
              depending on product availability and
              payment verification.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              5. Delivery
            </h2>
            <p>
              Delivery services are available only in
              supported locations. Estimated delivery
              times and delivery charges may vary depending
              on location, store availability, and order size.
            </p>
            <p className="mt-2">
              Customers should provide accurate delivery
              addresses and contact details.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              6. Cancellation and Refunds
            </h2>
            <p>
              Order cancellation and refund requests are
              handled according to the applicable QuickKart
              cancellation and refund policies. Eligibility
              may depend on the order status and applicable
              consumer protection laws.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              7. User Responsibilities
            </h2>
            <p>Users agree not to:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Provide false or misleading information.</li>
              <li>Use the website for unlawful activities.</li>
              <li>Attempt unauthorized access to our systems.</li>
              <li>Disrupt or misuse website functionality.</li>
              <li>Violate the rights of other users.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              8. Intellectual Property
            </h2>
            <p>
              Website content, branding, design, text,
              and other materials are protected by applicable
              intellectual property laws. Unauthorized
              copying or distribution is prohibited.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              9. Limitation of Liability
            </h2>
            <p>
              QuickKart will make reasonable efforts to
              provide reliable services. To the extent
              permitted by applicable law, QuickKart is
              not responsible for indirect losses arising
              from temporary service interruptions or
              third-party service failures.
            </p>
            <p className="mt-2">
              Nothing in these terms excludes liability
              that cannot legally be excluded.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              10. Third-Party Services
            </h2>
            <p>
              QuickKart may integrate third-party services
              for payments, authentication, hosting, and
              other functionality. Their services may be
              governed by separate terms and policies.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              11. Changes to Terms
            </h2>
            <p>
              We may update these Terms of Service from
              time to time. Updated terms will be published
              on this page with a revised date.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              12. Governing Law
            </h2>
            <p>
              These terms are subject to the applicable
              laws of India. Any disputes will be handled
              by the courts having appropriate jurisdiction,
              subject to applicable law.
            </p>
          </section>

          <section className="rounded-xl bg-emerald-50 p-5">
            <h2 className="mb-2 text-xl font-semibold text-emerald-800">
              13. Contact Us
            </h2>
            <p>
              For questions regarding these Terms of Service,
              please contact QuickKart:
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

export default TermsOfService;
