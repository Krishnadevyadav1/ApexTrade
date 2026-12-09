import React from "react";
import { Link } from "react-router-dom";
function Footer() {
    return (
        <div className="container ">
            <div className="row ">
           

            
            <div lg={3} md={12} className="col">
                <div className="mb-3">
                    {/* Replace src with your local Zerodha logo path */}
                    <img
                        src="media/images/logo.svg"
                        alt="Zerodha Logo"
                        height="20"
                    />
                </div>

                <p className="text-muted small mb-3">
                    © 2010 - 2026, Zerodha Broking Ltd.<br />
                    All rights reserved.
                </p>

                {/* Social Icons Row 1 (Requires Bootstrap Icons or FontAwesome) */}
                <div className="d-flex gap-3 mb-2 fs-5">
                    <Link to="#" className="text-secondary text-decoration-none" aria-label="X">
                        <i className="bi bi-twitter-x"></i>
                    </Link>
                    <Link to="#" className="text-secondary text-decoration-none" aria-label="Facebook">
                        <i className="bi bi-facebook"></i>
                    </Link>
                    <Link to="#" className="text-secondary text-decoration-none" aria-label="Instagram">
                        <i className="bi bi-instagram"></i>
                    </Link>
                    <Link to="#" className="text-secondary text-decoration-none" aria-label="LinkedIn">
                        <i className="bi bi-linkedin"></i>
                    </Link>
                </div>

                <hr className="my-2 w-75 text-muted" />

                {/* Social Icons Row 2 */}
                <div className="d-flex gap-3 mb-3 fs-5">
                    <Link to="#" className="text-secondary text-decoration-none" aria-label="YouTube">
                        <i className="bi bi-youtube"></i>
                    </Link>
                    <Link to="#" className="text-secondary text-decoration-none" aria-label="WhatsApp">
                        <i className="bi bi-whatsapp"></i>
                    </Link>
                    <Link to="#" className="text-secondary text-decoration-none" aria-label="Telegram">
                        <i className="bi bi-telegram"></i>
                    </Link>
                </div>

                {/* App Store Badges */}
                <div className="d-flex gap-2">
                    <a href="#">
                        <img
                            src="https://zerodha.com"
                            alt="Get it on Google Play"
                            height="34"
                        />
                    </a>
                    <a href="#">
                        <img
                            src="https://zerodha.com"
                            alt="Download on the App Store"
                            height="34"
                        />
                    </a>
                </div>
            </div>

            {/* Column 2: Account */}
            <div lg={2} md={3} sm={6} className="col">
                <h5 className="fs-6 fw-semibold mb-3 text-dark">Account</h5>
                <ul className="list-unstyled">
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Open demat account</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Minor demat account</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">NRI demat account</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">HUF demat account</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Commodity</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Dematerialisation</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Fund transfer</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">MTF</Link></li>
                </ul>
            </div>

            {/* Column 3: Support */}
            <div lg={2} md={3} sm={6} className="col">
                <h5 className="fs-6 fw-semibold mb-3 text-dark">Support</h5>
                <ul className="list-unstyled">
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Contact us</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Support portal</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">How to file a complaint?</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Status of your complaints</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Bulletin</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Circular</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Z-Connect blog</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Downloads</Link></li>
                </ul>
            </div>

            {/* Column 4: Company */}
            <div lg={2} md={3} sm={6} className="col">
                <h5 className="fs-6 fw-semibold mb-3 text-dark">Company</h5>
                <ul className="list-unstyled">
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">About</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Philosophy</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Press &amp; media</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Careers</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Zerodha Cares (CSR)</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Zerodha.tech</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Open source</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Referral program</Link></li>
                </ul>
            </div>

            {/* Column 5: Quick links */}
            <div lg={2} md={3} sm={6} className="col">
                <h5 className="fs-6 fw-semibold mb-3 text-dark">Quick links</h5>
                <ul className="list-unstyled">
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Upcoming IPOs</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Brokerage charges</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Market holidays</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Economic calendar</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Calculators</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Markets</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Sectors</Link></li>
                    <li className="mb-2"><Link to="#" className="text-decoration-none text-secondary">Gift Nifty</Link></li>
                </ul>
            </div>
            </div>

            <div className="text-muted mt-4" style={{ fontSize: '10.5px', lineHeight: '1.6' }}>
                <p className="mb-2">
                    Zerodha Broking Limited: Member of NSE, BSE, MCX &amp; MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <a href="mailto:complaints@zerodha.com" >complaints@zerodha.com</a>, for DP related to <a href="mailto:dp@zerodha.com" >dp@zerodha.com</a>. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF
                </p>

                <p className="mb-2">
                    Procedure to file a complaint on <a href="#" >SEBI SCORES</a>/<a href="#">SMARTODR</a>: Register on SCORES portal &amp; SMARTODR. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of grievances
                </p>

                <p className="mb-2">
                    <a href="#"
                    >Smart Online Dispute Resolution</a> | <a href="#"
                    >Grievances Redressal Mechanism</a> | <a href="#"
                    >Project Jagrook by SEBI</a>
                </p>

                <p className="mb-2">
                    Investments in securities market are subject to market risks; read all the related documents carefully before investing.
                </p>

                <p className="mb-2">
                    Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.
                </p>

                <p className="mb-2">
                    India's largest broker based on networth as per NSE. <a href="#" >NSE broker factsheet</a>
                </p>

                <p className="mb-2">
                    "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please <a href="#"
                    >create a ticket here</a>.
                </p>

                <p className="mb-2">
                    *Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.
                </p>

                <p className="mb-0">
                    Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded products. These are offered through Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are regulated by the Reserve Bank of India (RBI).
                </p>
            </div>

        </div>


    );
}

export default Footer;