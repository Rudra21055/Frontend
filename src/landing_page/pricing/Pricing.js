import React from 'react';

const Pricing = () => {
  return (
    <div className="container py-5 px-4 px-md-0" style={{ maxWidth: '1100px', fontFamily: '"Inter", "Segoe UI", sans-serif', color: '#444' }}>
      
      {/* 1. Account Opening Charges Table */}
      <section className="mb-5">
        <h2 className="fs-3 fw-normal mb-4 text-center text-md-start">Charges for account opening</h2>
        <div className="table-responsive">
          <table className="table table-bordered align-middle text-center">
            <thead className="bg-light text-muted small text-uppercase fw-bold">
              <tr>
                <th className="text-start ps-4 py-3">Type of account</th>
                <th className="py-3">Charges</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="text-start ps-4 py-3">Online account</td><td><span className="text-success fw-bold">FREE</span></td></tr>
              <tr><td className="text-start ps-4 py-3">Offline account</td><td><span className="text-success fw-bold">FREE</span></td></tr>
              <tr><td className="text-start ps-4 py-3">NRI account (offline only)</td><td className="fw-medium">₹ 500</td></tr>
              <tr><td className="text-start ps-4 py-3">Partnership, LLP, HUF, or Corporate accounts (offline only)</td><td className="fw-medium">₹ 500</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Demat AMC Table */}
      <section className="mb-5">
        <h2 className="fs-3 fw-normal mb-4 text-center text-md-start">Demat AMC (Annual Maintenance Charge)</h2>
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="bg-light text-muted small text-uppercase fw-bold">
              <tr>
                <th className="ps-4 py-3">Value of holdings</th>
                <th className="py-3">AMC</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="ps-4 py-3">Up to ₹4 lakh</td><td><span className="text-success fw-bold">FREE*</span></td></tr>
              <tr><td className="ps-4 py-3">₹4 lakh - ₹10 lakh</td><td className="fw-medium">₹ 100 per year, charged quarterly*</td></tr>
              <tr><td className="ps-4 py-3">Above ₹10 lakh</td><td className="fw-medium">₹ 300 per year, charged quarterly</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-muted mt-2" style={{ fontSize: '0.75rem' }}>
          * Lower AMC is applicable only if the account qualifies as a Basic Services Demat Account (BSDA). BSDA account holders cannot hold more than one demat account. <a href="#" className="text-decoration-none">To learn more about BSDA, click here.</a>
        </p>
      </section>

      {/* 3. Optional Value Added Services Table */}
      <section className="mb-5">
        <h2 className="fs-3 fw-normal mb-4 text-center text-md-start">Charges for optional value added services</h2>
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="bg-light text-muted small text-uppercase fw-bold">
              <tr>
                <th className="ps-4 py-3">Service</th>
                <th className="py-3">Billing Frequency</th>
                <th className="py-3">Charges</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="ps-4 py-3 fw-medium">Tickertape</td>
                <td>Monthly / Annual</td>
                <td>Free: 0 | Pro: 249/2399</td>
              </tr>
              <tr>
                <td className="ps-4 py-3 fw-medium">Smallcase</td>
                <td>Per transaction</td>
                <td>Buy & Invest More: 100 | SIP: 10</td>
              </tr>
              <tr>
                <td className="ps-4 py-3 fw-medium">Investo Trade</td>
                <td>Monthly</td>
                <td>Connect: 500 | Personal: Free</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Charges Explained Section - 2 Column Grid */}
      <section className="mt-5 pt-4">
        <h2 className="fs-3 fw-normal mb-5 border-bottom pb-3">Charges explained</h2>
        <div className="row gx-md-5">
          
          {/* Left Column */}
          <div className="col-md-6">
            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Securities/Commodities transaction tax</h3>
              <p className="small text-muted">Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. Charged only on selling side when trading intraday or on F&O.</p>
              <p className="small text-muted italic border-start ps-3 border-2">When trading at Investo, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Transaction/Turnover Charges</h3>
              <p className="small text-muted mb-2">Charged by exchanges (NSE, BSE, MCX) on the value of your transactions.</p>
              <ul className="text-muted ps-3 small" style={{ fontSize: '0.75rem', lineHeight: '1.6' }}>
                <li className="mb-1">BSE revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016.</li>
                <li className="mb-1">BSE revised transaction charges in SS and ST groups to ₹1,00,000 per crore of gross turnover.</li>
                <li className="mb-1">BSE revised transaction charges for group A, B and other non exclusive scrips at ₹375 per crore of turnover w.e.f. December 1, 2022.</li>
                <li className="mb-1">BSE revised transaction charges in M, MT, TS and MS groups to ₹275 per crore of gross turnover.</li>
              </ul>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Call & trade</h3>
              <p className="small text-muted">Additional charges of ₹50 per order for orders placed through a dealer at Investo including auto square off orders.</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Stamp charges</h3>
              <p className="small text-muted">Stamp charges by the Government of India as per the Indian Stamp Act of 1899 for transacting in instruments on the stock exchanges and depositories.</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">NRI brokerage charges</h3>
              <ul className="small text-muted ps-0 list-unstyled">
                <li>• For a non-PIS account, 0.5% or ₹50 per executed order (whichever is lower).</li>
                <li>• For a PIS account, 0.5% or ₹200 per executed order (whichever is lower).</li>
                <li>• ₹500 + GST as yearly account maintenance charges (AMC) charges.</li>
              </ul>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Account with debit balance</h3>
              <p className="small text-muted">If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Investor's Protection Fund Trust (IPFT) by NSE</h3>
              <p className="small text-muted mb-0">Equity/Futures: ₹10 per crore. Options: ₹50 per crore. Currency: ₹0.05 per lakh (Futures) and ₹2 per lakh (Options).</p>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-md-6">
            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">GST</h3>
              <p className="small text-muted">Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges + transaction charges)</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">SEBI Charges</h3>
              <p className="small text-muted">Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">DP (Depository participant) charges</h3>
              <p className="small text-muted mb-2">₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Investo fee + ₹2.34 GST) is charged when stocks are sold.</p>
              <ul className="text-muted ps-3 small" style={{ fontSize: '0.75rem' }}>
                <li>Female holders enjoy a discount of ₹0.25 on the CDSL fee.</li>
                <li>Debit transactions of mutual funds & bonds get an additional discount of ₹0.25.</li>
              </ul>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Margin Trading Facility (MTF)</h3>
              <p className="small text-muted mb-1">Interest: 0.04% per day (₹40 per lakh). Brokerage: 0.3% or Rs. 20.</p>
              <p className="small text-muted">MTF pledge charge: ₹15 + GST per pledge and unpledge request per ISIN.</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Corporate action order charges</h3>
              <p className="small text-muted">₹20 plus GST will be charged for OFS / buyback / takeover / delisting orders placed through Console.</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Off-market transfer charges</h3>
              <p className="small text-muted">₹25 per transaction.</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Physical CMR request</h3>
              <p className="small text-muted">First CMR request is free. Subsequent requests: ₹20 + ₹100 (courier) + 18% GST.</p>
            </div>

            <div className="mb-5">
              <h3 className="fs-6 fw-bold text-dark mb-2">Delayed Payment Charges</h3>
              <p className="small text-muted">Interest is levied at 18% a year or 0.05% per day on the debit balance in your trading account.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer Disclaimer */}
      <footer className="mt-5 pt-4 border-top">
        <h6 className="text-secondary fw-bold small text-uppercase mb-3" style={{ letterSpacing: '1px' }}>Disclaimer</h6>
        <p className="text-muted" style={{ fontSize: '0.68rem', lineHeight: '1.8' }}>
          For Delivery based trades, a minimum of ₹0.01 will be charged per contract note. Clients who opt to receive physical contract notes will be charged ₹20 per contract note plus courier charges. Brokerage will not exceed the rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerage is also charged on expired, exercised, and assigned options contracts. Free investments are available only for our retail individual clients. Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery brokerage.
        </p>
      </footer>
    </div>
  );
};

export default Pricing;