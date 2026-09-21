import Layout from "@/components/layout/Layout";

export const metadata = {
  title: "Privacy Policy | Aktivacity",
  robots: {
    index: false,
    follow: false,
  }
};

export default function PrivacyPolicy() {
  return (
    <Layout headerStyle={2} footerStyle={3} breadcrumbTitle="Privacy Policy">
      <section className="pt-space pb-space">
        <div className="container">
          <div className="row">
            
            <div className="col-lg-10 offset-lg-1">
              <h2 className="mb-4">Privacy Policy of Aktivacity</h2>
              <p className="pra-clr mb-4">At Aktivacity, the privacy of our clients is our top priority, and we respect it as our own. This policy describes how we collect, use, and protect your personal information. We are committed to maintaining the confidentiality of the data you share with us and ensuring compliance with applicable privacy laws.</p>
              
              <h4 className="mt-5 mb-3 white">Personal Information Collected</h4>
              <p className="pra-clr mb-3">We collect the following types of personal information:</p>
              <ul className="mb-4 list-unstyled pra-clr" style={{ display: 'grid', gap: '10px' }}>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-check theme-clr"></i> Name</li>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-check theme-clr"></i> Email address</li>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-check theme-clr"></i> Mailing address</li>
                <li className="d-flex align-items-start gap-2"><i className="fas fa-check theme-clr mt-1"></i> Information you provide when filling out forms, such as contact forms or service inquiries</li>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-check theme-clr"></i> Records of your previous interactions and purchases</li>
              </ul>
              <p className="pra-clr mb-4">This information is collected when you provide it during interactions with our website or services, such as during registration, ordering, or when saving your information with us.</p>
              
              <h4 className="mt-5 mb-3 white">Use of Collected Data</h4>
              <p className="pra-clr mb-3">The information we collect is used to enhance the quality of our services and improve your experience with us. Specifically, we use your personal data for the following purposes:</p>
              <ul className="mb-4 list-unstyled pra-clr" style={{ display: 'grid', gap: '10px' }}>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-arrow-right theme-clr"></i> To process and confirm your orders or service requests</li>
                <li className="d-flex align-items-start gap-2"><i className="fas fa-ar row-right theme-clr mt-1"></i> To communicate with you about your account, including providing updates, notifications, and customer support</li>
                <li className="d-flex align-items-start gap-2"><i className="fas fa-arrow-right theme-clr mt-1"></i> To send promotional materials, newsletters, or updates on our services (where you have opted-in)</li>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-arrow-right theme-clr"></i> To improve the design and functionality of our website and services</li>
                <li className="d-flex align-items-start gap-2"><i className="fas fa-arrow-right theme-clr mt-1"></i> To respond to queries, concerns, or feedback submitted via our contact forms</li>
              </ul>
              
              <h4 className="mt-5 mb-3 white">SMS Messaging Policy</h4>
              <p className="pra-clr mb-3">Aktivacity collects phone numbers solely for the purpose of providing service-related communications, including project updates, account notifications, customer support responses, and important service announcements.</p>
              <p className="pra-clr mb-3">No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.</p>
              <p className="pra-clr mb-4">You can opt out of receiving SMS messages at any time by replying “STOP” to any message or by contacting us at support@aktivacity.com for assistance.</p>
              
              <h4 className="mt-5 mb-3 white">Newsletter and Promotional Communications</h4>
              <p className="pra-clr mb-4">You may receive newsletters and promotional communications from us. If you no longer wish to receive such communications, you can unsubscribe by following the instructions included in each email or by emailing us at support@aktivacity.com.</p>
              
              <h4 className="mt-5 mb-3 white">Social Media Features and Widgets</h4>
              <p className="pra-clr mb-4">Our website may include social media features such as buttons or widgets from third-party platforms (e.g., Facebook). These features may collect your IP address and the pages you visit, and may set a cookie to function properly. Your interactions with these features are governed by the privacy policies of the respective companies.</p>
              
              <h4 className="mt-5 mb-3 white">Third Party Policy</h4>
              <p className="pra-clr mb-3">We do not rent, sell, or share your personal information with third parties for marketing or promotional purposes. We may share information in the following limited circumstances:</p>
              <ul className="mb-4 list-unstyled pra-clr" style={{ display: 'grid', gap: '10px' }}>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-shield-alt theme-clr"></i> To comply with applicable laws or respond to legal requests</li>
                <li className="d-flex align-items-center gap-2"><i className="fas fa-shield-alt theme-clr"></i> To protect the rights and safety of Aktivacity, our users, or the public</li>
              </ul>
              
              <h4 className="mt-5 mb-3 white">Security of Personal Information</h4>
              <p className="pra-clr mb-4">We take the security of your personal information seriously. All sensitive data is transmitted using Secure Sockets Layer (SSL) encryption. However, no method of transmission over the Internet is completely secure, and while we strive to protect your information, we cannot guarantee absolute security.</p>
              
              <h4 className="mt-5 mb-3 white">Accessing and Updating Your Information</h4>
              <p className="pra-clr mb-4">You may access and update your registered account information by signing into your account on our website. If you would like to make any changes to your account or request to delete your personal information, please contact us.</p>
              
              <h4 className="mt-5 mb-3 white">Cookies and Tracking Technologies</h4>
              <p className="pra-clr mb-3">We use cookies to enhance your experience on our website, such as remembering your login status and preferences. You can configure your browser to reject cookies, but this may limit your ability to use certain features of our site.</p>
              <p className="pra-clr mb-4">We also collect non-personally identifiable information through tools such as web analytics and tracking technologies, including IP addresses, browser types, and access times.</p>
              
              <h4 className="mt-5 mb-3 white">Clear Gifs (Web Beacons/Web Bugs)</h4>
              <p className="pra-clr mb-4">We may use clear gifs (web beacons/web bugs) to track the effectiveness of our site’s content and better understand user behavior. These do not collect personally identifiable information and are not linked to your personal data.</p>
              
              <h4 className="mt-5 mb-3 white">Testimonials</h4>
              <p className="pra-clr mb-4">With your consent, we may post your testimonial along with your name. If you wish to remove your testimonial, please contact us.</p>
              
              <h4 className="mt-5 mb-3 white">Links to Other Websites</h4>
              <p className="pra-clr mb-4">Our website may contain links to other websites. Please be aware that these sites have their own privacy practices, and we encourage you to read their privacy policies.</p>
              
              <h4 className="mt-5 mb-3 white">Notification of Privacy Policy Changes</h4>
              <p className="pra-clr mb-4">We reserve the right to modify this privacy policy at any time. Any changes will be posted on our website, and we may notify you via email or on the homepage. Please review this policy periodically to stay informed about how we are protecting your personal data.</p>
              
              <h4 className="mt-5 mb-3 white">Legal Disclaimer</h4>
              <p className="pra-clr mb-4">We may disclose your personal information when required by law, or when we believe that disclosure is necessary to protect our rights, comply with a judicial proceeding, court order, or legal process.</p>
              
              <h4 className="mt-5 mb-3 white">Contact Us</h4>
              <p className="pra-clr mb-2">If you have any questions or concerns about our privacy policy or how we handle your personal information, please contact us at:</p>
              <ul className="mb-4 list-unstyled pra-clr">
                <li className="d-flex align-items-center gap-2 mb-2"><i className="fas fa-envelope theme-clr"></i> support@aktivacity.com</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
