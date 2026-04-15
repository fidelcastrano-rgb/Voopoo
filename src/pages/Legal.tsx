import React from 'react';

export default function Legal({ type }: { type: 'terms' | 'privacy' | 'returns' | 'shipping' }) {
  const titles = {
    terms: 'Terms of Use',
    privacy: 'Privacy Policy',
    returns: 'Return & Refund Policy',
    shipping: 'Shipping Policy'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">{titles[type]}</h1>
      
      <div className="glass-card p-8 prose prose-invert max-w-none">
        <p className="text-gray-400 mb-8">Last updated: October 1, 2025</p>

        {type === 'terms' && (
          <>
            <h2>1. Age Verification</h2>
            <p>You must be 21 years of age or older to purchase products from Voopoo Vapes. Falsifying your age for the purpose of purchasing products from this site is strictly illegal and is punishable by law. Purchasing items on behalf of a minor is prohibited and punishable by law.</p>
            
            <h2>2. Product Authenticity</h2>
            <p>We guarantee that all Voopoo products sold on our platform are 100% authentic. However, we are an independent retailer and are not directly affiliated with the manufacturer (Shenzhen Woody Vapes Technology Co., Ltd.) beyond our authorized distributor relationships.</p>

            <h2>3. Health Warning</h2>
            <p>WARNING: Products sold on this site contain nicotine, a highly addictive chemical. Products sold on this site are intended for adult smokers. You must be of legal smoking age in your territory to purchase products.</p>

            <h2>4. Returns & Refunds</h2>
            <p>Due to the nature of the products, we only accept returns for Dead on Arrival (DOA) items within 14 days of delivery. All other sales are final.</p>
          </>
        )}
        
        {type === 'privacy' && (
          <>
            <h2>1. Information We Collect</h2>
            <p>We collect information you provide directly to us when you place an order, including your name, email address, phone number, shipping address, and payment information. We also collect age verification data as required by law.</p>

            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect to process your orders, communicate with you about your orders, provide customer support, and ensure compliance with age restriction laws.</p>

            <h2>3. Information Sharing</h2>
            <p>We do not sell your personal information. We may share your information with third-party service providers (such as shipping carriers and payment processors) only to the extent necessary to fulfill your order.</p>

            <h2>4. Security</h2>
            <p>We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.</p>
          </>
        )}

        {type === 'returns' && (
          <>
            <h2>1. Return Eligibility</h2>
            <p>Due to sanitary and safety reasons, we only accept returns on hardware devices (mods, kits) that are determined to be Dead on Arrival (DOA) or have a manufacturer defect within 14 days of delivery. E-liquids, disposable vapes, coils, pods, and tanks are final sale and cannot be returned under any circumstances.</p>

            <h2>2. How to Initiate a Return</h2>
            <p>To initiate a return for a defective device, please contact our customer support team with your order number, a detailed description of the issue, and photo/video evidence of the defect. Our team will review your request and provide a Return Merchandise Authorization (RMA) number if approved.</p>

            <h2>3. Refunds</h2>
            <p>Once your return is received and inspected, we will notify you of the approval or rejection of your refund. If approved, your refund will be processed, and a credit will automatically be applied to your original method of payment within 5-7 business days.</p>

            <h2>4. Exchanges</h2>
            <p>We only replace items if they are defective or damaged upon arrival. If you need to exchange a defective item for the same product, please contact our support team.</p>
          </>
        )}

        {type === 'shipping' && (
          <>
            <h2>1. Processing Time</h2>
            <p>All orders are processed within 1-2 business days (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped.</p>

            <h2>2. Shipping Rates and Estimates</h2>
            <p>Shipping charges for your order will be calculated and displayed at checkout. We offer standard shipping (3-5 business days) and expedited shipping (1-3 business days). Free standard shipping is available on orders over $100.</p>

            <h2>3. Age Verification Delivery</h2>
            <p>In accordance with federal and state laws, all deliveries containing vapor products require an adult signature (21+) upon delivery. The recipient must present a valid government-issued ID to the delivery driver. If no adult is available to sign, the package will be returned to us.</p>

            <h2>4. State Restrictions</h2>
            <p>Due to varying state laws regarding the sale and shipment of vapor products, we are unable to ship to certain states or municipalities. If your shipping address is in a restricted area, you will be notified at checkout and your order will not be processed.</p>
          </>
        )}
      </div>
    </div>
  );
}
