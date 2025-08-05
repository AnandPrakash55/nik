import React from "react";

const Footer = () => (
  <footer className="bg-gray-100 text-sm text-gray-700">
    <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Resources */}
      <div>
        <h3 className="font-semibold mb-2">Resources</h3>
        <ul className="space-y-1">
          <li>Find A Store</li>
          <li>Become A Member</li>
          <li>Running Shoe Finder</li>
          <li>Product Advice</li>
          <li>Send Us Feedback</li>
        </ul>
      </div>

      {/* Help */}
      <div>
        <h3 className="font-semibold mb-2">Help</h3>
        <ul className="space-y-1">
          <li>Get Help</li>
          <li>Order Status</li>
          <li>Delivery</li>
          <li>Returns</li>
          <li>Payment Options</li>
          <li>Contact Us On Nike.com Inquiries</li>
          <li>Contact Us On All Other Inquiries</li>
        </ul>
      </div>

      {/* Company */}
      <div>
        <h3 className="font-semibold mb-2">Company</h3>
        <ul className="space-y-1">
          <li>About Nike</li>
          <li>News</li>
          <li>Careers</li>
          <li>Investors</li>
          <li>Sustainability</li>
          <li>Impact</li>
          <li>Report a Concern</li>
        </ul>
      </div>

      {/* Country */}
      <div className="flex items-start justify-end h-full">
        <p className="flex items-center gap-1">
          🌐 <span>India</span>
        </p>
      </div>
    </div>

    <div className="border-t border-gray-300 text-xs px-6 py-4 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-2">
      <p>© 2025 Nike, Inc. All rights reserved</p>
      <div className="flex flex-wrap items-center gap-4">
        <span>Guides ⌄</span>
        <span>Terms of Sale</span>
        <span>Terms of Use</span>
        <span>Nike Privacy Policy</span>
        <span>Privacy Settings</span>
      </div>
    </div>
  </footer>
);

export default Footer;
