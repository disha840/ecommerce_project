
"use client";

import Link from "next/link";

export default function TermsAndConditions() {
    const sections = [
        {
            title: "1. Introduction",
            content: `Welcome to QuickKart. These Terms and Conditions govern your access to and use of our website, services, and applications. By accessing or using QuickKart, you agree to follow these terms. If you do not agree with any part of these terms, please do not use our services.`
        },
        {
            title: "2. Eligibility and User Account",
            content: `To use certain features of QuickKart, you may need to create an account. You agree to provide accurate, complete, and updated information during registration. You are responsible for maintaining the confidentiality of your account credentials and for all activities performed through your account.`
        },
        {
            title: "3. Products and Availability",
            content: `QuickKart offers groceries, food products, household essentials, and other daily-use items. Product availability depends on the selected store and its inventory. Product images are for representation purposes. Actual packaging, appearance, or brand details may vary. We reserve the right to modify or discontinue products without prior notice.`
        },
        {
            title: "4. Pricing and Payments",
            content: `All product prices are displayed in Indian Rupees (INR). Prices, discounts, and offers may change without prior notice. The applicable price will be displayed at checkout. Customers must make payments using the payment methods available on the platform, including Cash on Delivery or online payment where supported.`
        },
        {
            title: "5. Orders and Order Confirmation",
            content: `Placing an order on QuickKart does not guarantee acceptance of that order. Orders are subject to product availability, pricing verification, and successful payment where applicable. We reserve the right to reject or cancel an order in cases such as stock unavailability, incorrect pricing, suspected fraudulent activity, or operational issues.`
        },
        {
            title: "6. Delivery Policy",
            content: `QuickKart provides delivery services based on the customer's selected delivery location and service availability. Estimated delivery times are indicative and may vary due to traffic, weather conditions, high demand, or other circumstances. Customers must provide a correct and complete delivery address and contact number.`
        },
        {
            title: "7. Cancellation Policy",
            content: `Customers may request cancellation of an order before it is processed or dispatched, subject to the cancellation options available on the platform. Once an order has been dispatched or delivered, cancellation may not be possible. QuickKart reserves the right to cancel orders due to stock shortages, payment issues, or unforeseen circumstances.`
        },
        {
            title: "8. Returns and Refunds",
            content: `Returns and refunds are subject to product eligibility and the applicable return policy. Customers should report damaged, defective, missing, or incorrect products as soon as possible through the available customer support channels. Approved refunds will be processed using the applicable payment method or another supported method. Refund processing times may vary depending on the payment provider or bank.`
        },
        {
            title: "9. Offers and Discounts",
            content: `Promotional offers, coupons, and discounts are subject to specific terms and conditions. Offers may have eligibility requirements, minimum order values, expiry dates, and usage limits. QuickKart reserves the right to modify, suspend, or withdraw promotional offers at any time.`
        },
        {
            title: "10. User Responsibilities",
            content: `You agree not to misuse the QuickKart platform, provide false information, attempt unauthorized access, interfere with website functionality, or engage in fraudulent activities. Any activity that may harm QuickKart, its users, delivery partners, or business operations is prohibited.`
        },
        {
            title: "11. Privacy and Personal Information",
            content: `Your use of QuickKart is also governed by our Privacy Policy. We collect and use personal information such as name, email address, phone number, and delivery address to provide our services, process orders, and improve your shopping experience.`
        },
        {
            title: "12. Limitation of Liability",
            content: `QuickKart will make reasonable efforts to maintain accurate product information and reliable services. However, we do not guarantee uninterrupted or error-free access to the platform. To the extent permitted by applicable law, QuickKart shall not be liable for indirect or incidental losses arising from the use of our services.`
        },
        {
            title: "13. Intellectual Property",
            content: `All website content, including text, graphics, logos, design elements, and software, belongs to QuickKart or its respective licensors unless otherwise stated. You may not reproduce, distribute, modify, or commercially use any content without prior written permission.`
        },
        {
            title: "14. Changes to Terms",
            content: `QuickKart reserves the right to update or modify these Terms and Conditions at any time. Changes will become effective when published on this page. Continued use of our services after changes are published means you accept the updated terms.`
        },
        {
            title: "15. Governing Law and Jurisdiction",
            content: `These Terms and Conditions shall be governed by the laws of India. Any disputes arising from the use of QuickKart services shall be subject to the jurisdiction of the competent courts in the applicable jurisdiction.`
        },
        {
            title: "16. Contact Us",
            content: `If you have any questions or concerns regarding these Terms and Conditions, please contact the QuickKart support team through the following email address:`
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Header */}
            <div className="bg-emerald-800 text-white py-14 px-5">
                <div className="max-w-5xl mx-auto">
                    <p className="text-emerald-200 text-sm font-semibold uppercase tracking-widest mb-3">
                        QuickKart Policies
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold">
                        Terms & Conditions
                    </h1>

                    <p className="mt-4 text-emerald-100 text-sm md:text-base">
                        Please read these terms carefully before using QuickKart.
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-5xl mx-auto px-5 py-12">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10">

                    <div className="mb-8 border-b border-gray-100 pb-6">
                        <p className="text-sm text-gray-600 leading-7">
                            Welcome to QuickKart! These Terms and Conditions
                            explain the rules and guidelines for using our
                            grocery shopping platform. By using our website,
                            you acknowledge that you have read and agreed to
                            these terms.
                        </p>
                    </div>

                    <div className="space-y-8">
                        {sections.map((section, index) => (
                            <section key={index}>
                                <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
                                    {section.title}
                                </h2>

                                <p className="text-sm md:text-base text-gray-600 leading-7">
                                    {section.content}

                                    {index === 15 && (
                                        <a
                                            href="mailto:dishagangwar13@gmail.com"
                                            className="ml-1 font-semibold text-emerald-700 hover:text-emerald-900"
                                        >
                                            dishagangwar13@gmail.com
                                        </a>
                                    )}
                                </p>
                            </section>
                        ))}
                    </div>

                    {/* Footer Note */}
                    <div className="mt-12 border-t border-gray-100 pt-6">
                        <p className="text-sm text-gray-500">
                            Thank you for choosing QuickKart. We appreciate
                            your trust and look forward to serving you.
                        </p>

                        <Link
                            href="/"
                            className="inline-block mt-5 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
                        >
                            ← Back to Home
                        </Link>
                    </div>

                </div>
            </div>

        </div>
    );
}
