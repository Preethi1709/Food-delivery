// import React from 'react'
// import "./Privacy.css"
// const Privacy = () => {
//   return (
//     <div>
//         <h1>Privacy Policy</h1>
//         <h3>Fusion Feast</h3>
//         <p>At Fusion Feast, we value your trust and are
//              committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you interact with our website, services, or digital platforms.
// </p>
// <h3>1.Information We Collect</h3>
//         <p>We may collect the following information when you use our services:

// Name, phone number, email address

// Delivery or billing address (for orders or reservations)

// Order details and preferences

// Any information you voluntarily provide through 
// contact forms, feedback, or inquiries</p>
//    <h3>How We Use Your Information</h3>   
//    <p>Your information is used to:

// Process orders, reservations, and customer requests

// Improve our services, menu, and customer experience

// Communicate updates, offers, or important service-related information

// Ensure security, prevent fraud, and comply with legal obligations</p>
// <h3>Data Sharing</h3>
// <p>We do not sell or rent your personal data. Information may only be shared with:

// Trusted service providers (payment processors, delivery partners) strictly for service fulfillment

// Legal authorities if required by law

// All third parties are required to maintain the confidentiality of your data.
// </p>
// <h2>Data Security</h2>
// <p>We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, loss, or misuse. While we strive to protect your data, no method of online 
//     transmission is completely secure</p>
//     <h2>Your Rights</h2>
//     <p>You have the right to:

// Access or update your personal information

// Request deletion of your data (subject to legal requirements)

// Opt out of promotional communications at any time</p>
// <h2>Changes to This Policy</h2>
// <p>Fusion Feast reserves the right to update this Privacy Policy as needed. Any changes will be posted on this page with an updated effective date

// </p>
// <h2>Contact Us</h2>
// <p>If you have any questions or concerns regarding this Privacy Policy, please contact us at:</p>
//     </div>
//   )
// }

// export default Privacy
import React from "react";
import "./Privacy.css";

const Privacy = () => {
  return (
    <div className="privacy">
      <h1>Privacy Policy</h1>
      <h3>Fusion Feast</h3>

      <p>
        At Fusion Feast, we value your trust and are committed to protecting your
        personal information. This Privacy Policy explains how we collect, use,
        and safeguard your data when you interact with our website, services, or
        digital platforms.
      </p>

      <h3>1. Information We Collect</h3>
      <p>We may collect the following information when you use our services:</p>
      <ul>
        <li>Name, phone number, and email address</li>
        <li>Delivery or billing address (for orders or reservations)</li>
        <li>Order details and preferences</li>
        <li>
          Any information you voluntarily provide through contact forms,
          feedback, or inquiries
        </li>
      </ul>

      <h3>2. How We Use Your Information</h3>
      <p>Your information is used to:</p>
      <ul>
        <li>Process orders, reservations, and customer requests</li>
        <li>Improve our services, menu, and customer experience</li>
        <li>
          Communicate updates, offers, or important service-related information
        </li>
        <li>Ensure security, prevent fraud, and comply with legal obligations</li>
      </ul>

      <h3>3. Data Sharing</h3>
      <p>
        We do not sell or rent your personal data. Information may only be shared
        with:
      </p>
      <ul>
        <li>
          Trusted service providers (payment processors, delivery partners)
          strictly for service fulfillment
        </li>
        <li>Legal authorities if required by law</li>
      </ul>
      <p>
        All third parties are required to maintain the confidentiality of your
        data.
      </p>

      <h3>4. Data Security</h3>
      <p>
        We implement appropriate technical and organizational measures to protect
        your personal information from unauthorized access, loss, or misuse.
        While we strive to protect your data, no method of online transmission is
        completely secure.
      </p>

      <h3>5. Your Rights</h3>
      <p>You have the right to:</p>
      <ul>
        <li>Access or update your personal information</li>
        <li>
          Request deletion of your data (subject to legal requirements)
        </li>
        <li>Opt out of promotional communications at any time</li>
      </ul>

      <h3>6. Changes to This Policy</h3>
      <p>
        Fusion Feast reserves the right to update this Privacy Policy as needed.
        Any changes will be posted on this page with an updated effective date.
      </p>

      <h3>Contact Us</h3>
      <p>
        If you have any questions or concerns regarding this Privacy Policy,
        please contact us at:
        <br />
        <strong>Email:</strong> contact@fusion_feast.com
      </p>
    </div>
  );
};

export default Privacy;
