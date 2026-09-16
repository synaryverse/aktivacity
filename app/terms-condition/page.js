import Layout from "@/components/layout/Layout";

export const metadata = {
  title: "Terms & Conditions | Aktivacity",
  robots: {
    index: false,
    follow: false,
  }
};

export default function TermsCondition() {
  return (
    <Layout headerStyle={2} footerStyle={3} breadcrumbTitle="Terms & Conditions">
      <section className="pt-space pb-space">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 offset-lg-1">
              <h2 className="mb-4">Terms and Conditions of Aktivacity</h2>

              <h4 className="mt-5 mb-3 white">1. Introduction</h4>
              <p className="pra-clr mb-4">By accessing and using the services provided by Aktivacity (referred to as "the Company," "we," "our," or "us"), you agree to comply with and be bound by these Terms and Conditions. If you do not agree to these terms, you are not authorized to use our services.</p>

              <h4 className="mt-5 mb-3 white">2. Services Provided</h4>
              <p className="pra-clr mb-4">We offer a variety of services including but not limited to web design, development, branding, digital marketing, and customer support services. These services are subject to the terms outlined below.</p>

              <h4 className="mt-5 mb-3 white">3. Customer Obligations</h4>
              <p className="pra-clr mb-4">As a customer, you agree to provide accurate, up-to-date information when interacting with Aktivacity. This includes but is not limited to personal contact details, project specifications, and payment information. You are responsible for ensuring the confidentiality of your account information and for all activities that occur under your account.</p>

              <h4 className="mt-5 mb-3 white">4. Payment Terms</h4>
              <p className="pra-clr mb-4">All services provided by Aktivacity are subject to the payment terms agreed upon at the time of purchase or contract signing. Payments are due as outlined in the contract or invoice, and failure to meet payment deadlines may result in delays or suspension of services.</p>

              <h4 className="mt-5 mb-3 white">5. Revisions and Turnaround Time</h4>
              <p className="pra-clr mb-4">The number of revisions available to you is based on the service package you selected. Aktivacity aims to provide high-quality results and will continue revising until your needs are met as per the scope of your selected service package. Typical turnaround time for projects is 48–72 hours for revisions.</p>

              <h4 className="mt-5 mb-3 white">6. Refund Policy</h4>
              <p className="pra-clr mb-4">Refunds are available under specific circumstances. However, certain conditions apply, such as when the primary design concept or service has been finalized. Refunds will be processed based on the policy set forth at the time of purchase. For a detailed explanation of our refund policy, please refer to the relevant section on our website.</p>

              <h4 className="mt-5 mb-3 white">7. Design Ownership and Rights</h4>
              <p className="pra-clr mb-4">Upon finalization and full payment for the services rendered, the client will own 100% of the final design and related intellectual property rights. However, the client does not own materials or media created during revisions or preliminary stages of the design process.</p>

              <h4 className="mt-5 mb-3 white">8. Messaging Terms & Conditions</h4>
              <p className="pra-clr mb-3">By opting in, you agree to receive SMS messages from Aktivacity, including service updates, project notifications, appointment reminders, and customer support communications.</p>
              <ul className="mb-4 list-unstyled pra-clr" style={{ display: 'grid', gap: '10px' }}>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-check theme-clr"></i> Message frequency may vary.</li>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-check theme-clr"></i> Message and data rates may apply.</li>
                <li className="d-flex align-items-start gap-2"><i className="fas fa-check theme-clr mt-1"></i> For help, reply HELP or contact us at support@aktivacity.com.</li>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-check theme-clr"></i> You can opt out at any time by replying STOP to any message.</li>
              </ul>

              <h4 className="mt-5 mb-3 white">9. Content Creation and Population</h4>
              <p className="pra-clr mb-4">Aktivacity does not automatically provide content creation (text, images) unless specifically requested. We may provide stock images or text for the website as part of the service, but the responsibility for providing original content (such as product descriptions or custom images) rests with the client.</p>

              <h4 className="mt-5 mb-3 white">10. Confidentiality and Non-Disclosure</h4>
              <p className="pra-clr mb-4">We maintain strict confidentiality regarding your personal and project information. We do not share, sell, or distribute your information to third parties unless required by law or with your explicit consent.</p>

              <h4 className="mt-5 mb-3 white">11. Customer Support and Communication</h4>
              <p className="pra-clr mb-4">Our customer support team is available Monday to Friday from 9 AM to 6 PM (PKT). Please use the official contact channels such as our website or email (support@aktivacity.com) for communication. We are not liable for any issues arising from communication through unauthorized channels.</p>

              <h4 className="mt-5 mb-3 white">12. Technical Support</h4>
              <p className="pra-clr mb-4">While Aktivacity will assist in deploying and setting up your website or other services, we do not provide ongoing technical support unless explicitly stated in the service agreement.</p>

              <h4 className="mt-5 mb-3 white">13. Third-Party Services</h4>
              <p className="pra-clr mb-4">Certain services provided by Aktivacity may include third-party tools or services. We do not control or guarantee the reliability of these services. Any issues arising from the use of third-party services are not our responsibility.</p>

              <h4 className="mt-5 mb-3 white">14. Changes to Terms</h4>
              <p className="pra-clr mb-4">Aktivacity reserves the right to modify these Terms and Conditions at any time. We will notify clients of material changes either through email or by posting updated terms on our website. Please review these terms regularly to stay informed of any updates.</p>

              <h4 className="mt-5 mb-3 white">15. Limitation of Liability</h4>
              <p className="pra-clr mb-4">In no event will Aktivacity be liable for any indirect, incidental, special, or consequential damages arising out of the use or inability to use our services, even if we have been advised of the possibility of such damages.</p>

              <h4 className="mt-5 mb-3 white">16. Governing Law</h4>
              <p className="pra-clr mb-4">These Terms and Conditions shall be governed by and construed in accordance with the applicable laws of Pakistan.</p>

              <h4 className="mt-5 mb-3 white">17. Contact Information</h4>
              <p className="pra-clr mb-2">For any questions or clarifications regarding these Terms and Conditions, please contact us at:</p>
              <ul className="mb-4 list-unstyled pra-clr">
                <li className="d-flex align-items-center gap-2"><i className="fas fa-envelope theme-clr"></i> support@aktivacity.com</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
