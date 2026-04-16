import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";

const Privacy = () => (
  <PageLayout>
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">Legal</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-8">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-12">Last updated: April 16, 2026</p>
        </ScrollReveal>

        <div className="prose prose-invert max-w-none space-y-8">
          {[
            {
              title: "1. Information We Collect",
              body: "We collect information you provide directly, such as your name, email address, company name, and job title when you create an account, request a demo, or contact us. We also automatically collect usage data including IP address, browser type, pages visited, and interaction patterns to improve our services.",
            },
            {
              title: "2. How We Use Your Information",
              body: "We use collected information to provide and maintain the VizeEst platform, communicate with you about your account and updates, improve our services and develop new features, ensure security and prevent fraud, and comply with legal obligations.",
            },
            {
              title: "3. Data Sharing",
              body: "We do not sell your personal information. We may share data with trusted service providers who assist in operating our platform, when required by law or legal process, or in connection with a merger, acquisition, or sale of assets with appropriate notice.",
            },
            {
              title: "4. Data Security",
              body: "We implement industry-standard security measures including encryption in transit and at rest, access controls, and regular security audits to protect your information. However, no method of transmission over the Internet is 100% secure.",
            },
            {
              title: "5. Data Retention",
              body: "We retain your personal information for as long as your account is active or as needed to provide services. You may request deletion of your data at any time by contacting us. We will retain and use information as necessary to comply with legal obligations.",
            },
            {
              title: "6. Your Rights",
              body: "Depending on your jurisdiction, you may have the right to access, correct, or delete your personal data, object to or restrict processing, data portability, and withdraw consent. To exercise these rights, contact us at privacy@vizeest.com.",
            },
            {
              title: "7. Cookies",
              body: "We use essential cookies to operate the platform and optional analytics cookies to understand usage patterns. You can manage cookie preferences through your browser settings.",
            },
            {
              title: "8. Changes to This Policy",
              body: "We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the 'Last updated' date.",
            },
            {
              title: "9. Contact Us",
              body: "If you have questions about this Privacy Policy, please contact us at privacy@vizeest.com.",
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

export default Privacy;
