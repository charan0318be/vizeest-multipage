import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";

const Terms = () => (
  <PageLayout>
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">Legal</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-8">Terms & Conditions</h1>
          <p className="text-sm text-muted-foreground mb-12">Last updated: April 16, 2026</p>
        </ScrollReveal>

        <div className="prose prose-invert max-w-none space-y-8">
          {[
            {
              title: "1. Acceptance of Terms",
              body: "By accessing or using the VizeEst platform, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, you may not use the platform. These terms apply to all users, including visitors, registered users, and subscribers.",
            },
            {
              title: "2. Description of Service",
              body: "VizeEst provides a steel takeoff and estimation support platform that includes drawing interpretation, 3D visualization, quantity verification, and workflow tools designed for steel fabricators, estimators, and detailers.",
            },
            {
              title: "3. Account Registration",
              body: "To access certain features, you must create an account with accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. You must notify us immediately of any unauthorized use.",
            },
            {
              title: "4. Acceptable Use",
              body: "You agree not to use the platform for any unlawful purpose, attempt to gain unauthorized access to any part of the service, interfere with or disrupt the platform's infrastructure, reverse engineer or decompile any part of the software, or use the platform to transmit malicious code.",
            },
            {
              title: "5. Intellectual Property",
              body: "All content, features, and functionality of the VizeEst platform are owned by VizeEst and are protected by copyright, trademark, and other intellectual property laws. Your use of the platform does not grant you ownership of any intellectual property rights in the platform or its content.",
            },
            {
              title: "6. User Content",
              body: "You retain ownership of drawings, data, and other content you upload to the platform. By uploading content, you grant VizeEst a limited license to process and display that content as necessary to provide the service. We will not share your uploaded content with third parties except as required to deliver the service.",
            },
            {
              title: "7. Subscription and Payments",
              body: "Paid features are billed according to the pricing plan you select. All fees are non-refundable unless otherwise stated. We reserve the right to modify pricing with 30 days' notice. Failure to pay may result in suspension or termination of your account.",
            },
            {
              title: "8. Limitation of Liability",
              body: "VizeEst is provided 'as is' without warranties of any kind. We shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the platform. Our total liability shall not exceed the amount paid by you in the 12 months preceding the claim.",
            },
            {
              title: "9. Termination",
              body: "Either party may terminate this agreement at any time. Upon termination, your right to use the platform ceases immediately. We may suspend or terminate your access if you violate these terms. Data export options will be available for a reasonable period after termination.",
            },
            {
              title: "10. Governing Law",
              body: "These terms shall be governed by and construed in accordance with applicable laws. Any disputes arising from these terms shall be resolved through binding arbitration or in the courts of the applicable jurisdiction.",
            },
            {
              title: "11. Changes to Terms",
              body: "We reserve the right to modify these terms at any time. Material changes will be communicated via email or platform notification at least 30 days before taking effect. Continued use of the platform after changes constitutes acceptance of the new terms.",
            },
            {
              title: "12. Contact",
              body: "For questions about these Terms & Conditions, please contact us at legal@vizeest.com.",
            },
          ].map((section) => (
            <ScrollReveal key={section.title}>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">{section.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{section.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Terms;
