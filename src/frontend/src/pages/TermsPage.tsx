import { FileText, Scale } from "lucide-react";
import { motion } from "motion/react";

const SECTIONS = [
  {
    id: "about",
    title: "1. About the Company",
    content: [
      "DHRUV MONOFIL BY BRAHMANI CREATION is a leading manufacturer and supplier of high-performance monofilament products headquartered in Surat, Gujarat, India. We specialise in producing precision-engineered monofilament yarns and fibres for technical textiles, filtration systems, fishing nets, agricultural netting, and diverse industrial applications.",
      "Our products are manufactured to exacting quality standards and sold exclusively through this platform. We serve both retail customers and bulk industrial buyers across India and select international markets.",
      "For all support and commercial enquiries, please contact us at dhruvmonofil@gmail.com. Our team is committed to responding within 1–2 business days.",
    ],
  },
  {
    id: "acceptance",
    title: "2. Acceptance of Terms",
    content: [
      "By accessing, browsing, or placing an order on this platform, you confirm that you have read, understood, and agree to be bound by these Terms and Conditions in their entirety. If you do not agree with any part of these Terms, you must not use this platform or place any order.",
      'These Terms constitute a legally binding agreement between you ("the Customer") and Dhruv Monofil by Brahmani Creation ("the Company", "we", "us", or "our").',
      "You represent that you are at least 18 years of age, legally competent to enter into contracts, and are authorised to make purchases on this platform. If you are placing an order on behalf of a business entity, you confirm that you have the authority to bind that entity to these Terms.",
      "We reserve the right to modify these Terms at any time. Continued use of the platform following notification of changes constitutes acceptance of the revised Terms.",
    ],
  },
  {
    id: "products",
    title: "3. Products and Pricing",
    content: [
      "All products listed on this platform are sold strictly by weight, measured in kilograms (kg). Unit-based pricing is not applicable. The minimum order quantity per product may vary and is displayed on the individual product listing page.",
      "Prices are displayed in Indian Rupees (₹) and are inclusive of applicable Goods and Services Tax (GST) unless otherwise explicitly stated. Prices may change without prior notice; however, the price confirmed at the time of order placement shall apply to that order.",
      "Bulk Pricing Tiers: We operate a tiered pricing model. Higher-volume orders are automatically eligible for reduced per-kilogram pricing. The applicable tier is determined at checkout based on the total quantity in your cart. Tier thresholds and corresponding prices are clearly displayed on each product page.",
      "Product Specifications: All technical specifications — including diameter (mm), tensile strength (N), material composition, elongation at break, and available colours — are provided in good faith for reference purposes. Minor variances within industry-standard manufacturing tolerances (±2%) are acceptable and shall not constitute a defect or grounds for return.",
      "The Company reserves the right to discontinue any product, update its specifications, or modify available variants at any time without prior notice. Existing confirmed orders shall not be affected by such changes.",
    ],
  },
  {
    id: "ordering",
    title: "4. Order Processing and Confirmation",
    content: [
      "An order is considered placed once you have completed the checkout process and received an order confirmation. Order confirmation does not constitute final acceptance; orders are subject to payment verification and stock availability.",
      "You will receive an order confirmation notification containing your unique Order ID, itemised order details, confirmed pricing, and estimated dispatch date. Please retain this for your records.",
      "The Company reserves the right to reject or cancel any order at its sole discretion, including in cases of: (a) inaccurate product or pricing information; (b) stock unavailability; (c) suspected fraudulent activity; or (d) failure to meet verification requirements for bulk orders. A full refund will be issued promptly for any cancelled orders.",
      "Referral Codes: Valid referral codes must be applied at the time of checkout. Discounts associated with referral codes cannot be applied retrospectively to confirmed orders. Misuse or unauthorised sharing of referral codes may result in account suspension.",
      "Bulk Order Enquiries: For orders exceeding standard thresholds or requiring custom specifications, please submit a Bulk Order Enquiry through the platform. Our sales team will respond with a formal quotation within 2 business days.",
    ],
  },
  {
    id: "shipping",
    title: "5. Shipping and Delivery",
    content: [
      "Standard Delivery: Orders are typically dispatched within 1–3 business days of payment confirmation. Estimated delivery times within India range from 3 to 10 business days, depending on the destination pincode and carrier schedule.",
      "Bulk Orders: Orders above 500 kg may require an additional 2–5 business days for quality inspection and packaging before dispatch. You will be notified of the expected dispatch date at the time of order confirmation.",
      "Tracking: Each dispatched order is assigned a unique Tracking ID and barcode. You can track your shipment in real time through the 'My Orders' section of your account.",
      "Delivery Charges: Applicable shipping charges are displayed at checkout before order confirmation. Charges vary based on order weight, destination, and chosen carrier. Orders above specified weight thresholds may qualify for complimentary shipping; details are displayed during checkout.",
      "Risk and Title: Risk of loss and title to the goods passes to the buyer upon handover to the carrier for dispatch. The Company is not liable for delays, losses, or damages arising from the carrier's actions, force majeure events, natural disasters, or government restrictions.",
      "Delivery Attempts: If delivery is unsuccessful due to an incorrect address provided by the customer or failure to receive the consignment, re-delivery charges may apply. The Company is not responsible for orders lost due to inaccurate delivery information.",
    ],
  },
  {
    id: "returns",
    title: "6. Returns and Refunds Policy",
    content: [
      "Given the industrial and technical nature of our products, returns are accepted only in the following circumstances: (a) manufacturing defects confirmed upon inspection; (b) incorrect product dispatched (wrong specifications, grade, or colour); or (c) significant quantity discrepancy (more than 2% deviation from invoiced weight).",
      "Return Process: To initiate a return, contact us at dhruvmonofil@gmail.com within 7 calendar days of delivery. Your email must include: your Order ID, clear photographs of the product and defect, the invoice or delivery confirmation, and a concise description of the issue.",
      "Inspection: Upon receiving your return request, our quality team will review the evidence provided and may request additional information. Approved returns must be shipped back in original, undamaged packaging within 5 business days of approval.",
      "Refunds: Approved refunds will be processed within 5–10 business days of receiving the returned goods and completing quality verification. Refunds will be credited to the original payment method or via NEFT bank transfer, at the customer's preference.",
      "Non-Returnable Items: The following are strictly non-returnable: (a) products that have been used, processed, dyed, or altered; (b) custom or special-order products manufactured to buyer-specific requirements; (c) products returned beyond the 7-day return window; (d) products without original packaging or documentation.",
      "Cancellations: Orders may be cancelled within 2 hours of placement, provided they have not yet been dispatched. Contact us immediately at dhruvmonofil@gmail.com for cancellation requests.",
    ],
  },
  {
    id: "payment",
    title: "7. Payment Terms",
    content: [
      "We accept the following payment methods: (a) UPI (Unified Payments Interface) via GPay, PhonePe, Paytm, or any UPI-compatible application; (b) Direct Bank Transfer via NEFT/RTGS; and (c) Card payment via Stripe (Visa, Mastercard, RuPay).",
      "UPI Payments: Your UPI ID must be valid and active. The format must follow the standard convention (e.g., yourname@bank). Orders are confirmed only upon successful payment. Failed UPI transactions are not debited; please retry or choose an alternative payment method.",
      "Bank Transfer: Customers selecting bank transfer must complete the transfer within 48 hours of order placement using the account details provided at checkout. Orders will be held pending receipt of funds. Please include your Order ID as the payment reference. Manual verification may take up to 1 business day after receipt.",
      "Stripe: Card payments are processed securely through Stripe's PCI-DSS compliant infrastructure. The Company does not store card details. Stripe's own terms and privacy policy apply to card transactions.",
      "All transactions are subject to Indian tax law. GST invoices are generated automatically and available in your account under 'My Orders'.",
      "In the event of a failed or declined payment, your order will not be confirmed. The Company is not responsible for bank charges, currency conversion fees, or international transaction fees levied by your payment provider.",
    ],
  },
  {
    id: "privacy",
    title: "8. Privacy and Data Protection",
    content: [
      "We collect personal information — including your name, email address, mobile number, delivery address, and payment-related details — solely to facilitate order processing, account management, and service improvements.",
      "Your data will not be sold, rented, or disclosed to any third party except: (a) where required by Indian law or a competent court order; (b) to our logistics partners for order delivery purposes (name and address only); or (c) to payment processors for transaction facilitation.",
      "We implement industry-standard security practices including data encryption, secure connections (HTTPS), and access controls to safeguard your personal information. However, no electronic transmission over the internet is entirely secure, and we cannot guarantee absolute security.",
      "By creating an account, you consent to receiving transactional communications, including order confirmations, dispatch notifications, and status updates, via your registered email and phone number. You may opt out of non-transactional marketing communications at any time.",
      "Data Retention: We retain your personal data for as long as your account is active or as required to fulfil our legal obligations. You may request deletion of your data by contacting dhruvmonofil@gmail.com; however, certain records may be retained as required by law.",
    ],
  },
  {
    id: "intellectual",
    title: "9. Intellectual Property",
    content: [
      "All content on this platform — including but not limited to the brand name 'DHRUV MONOFIL BY BRAHMANI CREATION', logos, product photography, technical datasheets, website design, text, and software — is the exclusive intellectual property of Brahmani Creation and is protected under applicable Indian intellectual property laws.",
      "You are granted a limited, non-exclusive, non-transferable licence to access and use this platform solely for personal or legitimate commercial purchasing purposes. You may not reproduce, distribute, modify, display, or create derivative works from any content on this platform without prior written consent from the Company.",
      "Any unauthorised use of our trademarks, product names, or brand identity may result in legal action.",
    ],
  },
  {
    id: "liability",
    title: "10. Limitation of Liability",
    content: [
      "To the maximum extent permitted by applicable law, the Company's total aggregate liability for any claim arising out of or relating to your use of this platform or the purchase of products shall not exceed the total amount paid by you for the specific order giving rise to the claim.",
      "The Company shall not be liable for any: (a) indirect, incidental, special, or consequential damages; (b) loss of profits, revenue, or business opportunity; (c) data loss or corruption; (d) damages arising from the use of products beyond their stated technical specifications; or (e) delays or non-performance caused by circumstances beyond our reasonable control.",
      "Buyer Responsibility: It is the buyer's sole responsibility to verify that the products ordered meet their specific technical, regulatory, and application requirements before placing a bulk order. We strongly recommend requesting product samples for critical applications. The Company provides technical specifications in good faith but makes no warranty regarding fitness for a specific purpose beyond what is stated.",
      "Nothing in these Terms shall limit or exclude liability for death or personal injury caused by negligence, fraud, or any other matter that cannot be excluded under applicable Indian law.",
    ],
  },
  {
    id: "governing",
    title: "11. Governing Law and Dispute Resolution",
    content: [
      "These Terms and Conditions shall be governed by and construed in accordance with the laws of the Republic of India. The courts of Surat, Gujarat shall have exclusive jurisdiction over any disputes arising from these Terms or your use of the platform.",
      "Dispute Resolution: In the event of any dispute, the parties shall first attempt to resolve the matter amicably through good-faith negotiation within 30 days of written notice of the dispute.",
      "Arbitration: If the dispute cannot be resolved through negotiation, it shall be referred to and finally resolved by binding arbitration conducted under the Arbitration and Conciliation Act, 1996 (India), as amended. The seat of arbitration shall be Surat, Gujarat. The language of arbitration shall be English. The arbitral award shall be final and binding on both parties.",
      "Nothing in this clause prevents either party from seeking urgent injunctive or interim relief from a competent court where necessary to protect its rights.",
    ],
  },
  {
    id: "contact",
    title: "12. Contact Information",
    content: [
      "For any questions, concerns, complaints, or requests relating to these Terms and Conditions, your order, or our products and services, please contact us through the following channel:",
      "Email: dhruvmonofil@gmail.com",
      "Company: DHRUV MONOFIL BY BRAHMANI CREATION",
      "Address: Surat, Gujarat, India",
      "Support Hours: Monday to Saturday, 9:00 AM – 6:00 PM IST",
      "We are committed to acknowledging all enquiries within 1 business day and providing a full resolution within 5 business days.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Header */}
      <section
        className="py-16 border-b border-border bg-card"
        data-ocid="terms.header_section"
      >
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
          >
            <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 flex-shrink-0">
              <FileText className="h-9 w-9 text-primary" />
            </div>
            <div>
              <p className="text-xs font-mono text-primary tracking-widest uppercase mb-1">
                Legal Documentation
              </p>
              <h1 className="font-display font-black text-3xl md:text-4xl text-foreground leading-tight">
                Terms &amp; Conditions
              </h1>
              <p className="text-muted-foreground text-sm mt-2">
                Effective Date: January 2024 &mdash; Last Updated: May 2026
              </p>
              <p className="text-muted-foreground text-sm">
                <span className="font-semibold text-foreground">
                  DHRUV MONOFIL BY BRAHMANI CREATION
                </span>{" "}
                &mdash; Surat, Gujarat, India
              </p>
            </div>
          </motion.div>

          {/* Notice Banner */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-xl px-5 py-4"
          >
            <Scale className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground/80 leading-relaxed">
              Please read these Terms and Conditions carefully before placing an
              order. By using this platform, you agree to be legally bound by
              these Terms. For questions, contact us at{" "}
              <a
                href="mailto:dhruvmonofil@gmail.com"
                className="text-primary font-medium hover:underline"
              >
                dhruvmonofil@gmail.com
              </a>
              .
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12" data-ocid="terms.content_section">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 bg-card rounded-xl border border-border p-5">
                <h3 className="font-display font-bold text-xs text-foreground mb-4 uppercase tracking-widest">
                  Contents
                </h3>
                <nav className="space-y-0.5">
                  {SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block text-xs text-muted-foreground hover:text-primary py-1.5 px-2 rounded-md hover:bg-primary/5 transition-colors leading-snug"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Sections */}
            <main className="lg:col-span-3 space-y-12">
              {SECTIONS.map((section, i) => (
                <motion.section
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03, duration: 0.4 }}
                  className="scroll-mt-28"
                  data-ocid={`terms.section_${i + 1}`}
                >
                  <h2 className="font-display font-bold text-xl text-foreground mb-4 pb-3 border-b-2 border-primary/20 flex items-center gap-2">
                    {section.title}
                  </h2>
                  <div className="space-y-3.5">
                    {section.content.map((para, j) => {
                      const isLabeledLine =
                        para.startsWith("Email:") ||
                        para.startsWith("Company:") ||
                        para.startsWith("Address:") ||
                        para.startsWith("Support Hours:");

                      if (isLabeledLine) {
                        const colonIdx = para.indexOf(":");
                        const label = para.slice(0, colonIdx);
                        const value = para.slice(colonIdx + 1).trim();
                        return (
                          <div
                            // biome-ignore lint/suspicious/noArrayIndexKey: static content
                            key={j}
                            className="flex items-start gap-3 bg-muted/40 rounded-lg px-4 py-3"
                          >
                            <span className="text-sm font-semibold text-foreground min-w-[120px] flex-shrink-0">
                              {label}:
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {label === "Email" ? (
                                <a
                                  href={`mailto:${value}`}
                                  className="text-primary hover:underline font-medium"
                                >
                                  {value}
                                </a>
                              ) : (
                                value
                              )}
                            </span>
                          </div>
                        );
                      }

                      return (
                        <p
                          // biome-ignore lint/suspicious/noArrayIndexKey: static content
                          key={j}
                          className="text-sm text-muted-foreground leading-relaxed"
                        >
                          {para}
                        </p>
                      );
                    })}
                  </div>
                </motion.section>
              ))}

              {/* Footer Note */}
              <div className="border-t border-border pt-8 mt-8">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  These Terms and Conditions were last reviewed and updated in
                  May 2026. Any prior versions are superseded by this document.
                  For a printed copy, please contact us at{" "}
                  <a
                    href="mailto:dhruvmonofil@gmail.com"
                    className="text-primary hover:underline"
                  >
                    dhruvmonofil@gmail.com
                  </a>
                  .
                </p>
              </div>
            </main>
          </div>
        </div>
      </section>
    </div>
  );
}
