# GlowCraft Studio — Project Documentation

## 1. Project Overview

- **Project Name:** GlowCraft Studio
- **Business Category:** Salon & Spa
- **Website Type:** Single-Page Landing Website
- **Project Status:** Frontend and appointment enquiry backend implemented; final audit and deployment pending
- **Project Purpose:** Demonstration website
- **Brand Tagline:** Your Glow, Our Artistry.
- **Primary Location:** Andheri West, Mumbai, Maharashtra, India
- **Primary Objective:** Encourage visitors to submit salon and spa appointment enquiries
- **Primary CTA:** Book an Appointment
- **Homepage:** `index.html`
- **Local Project Directory:** `D:\web-projects\glowcraft-studio\`

GlowCraft Studio is a demonstration salon and spa website designed to showcase beauty and wellness services, pricing, portfolio content, and a functional appointment enquiry system.

Appointment enquiries are requests only. An appointment is not confirmed until the business communicates availability.

## 2. Branding and Design

- **Brand:** GlowCraft Studio
- **Visual Style:** Elegant, premium, welcoming
- **Primary Colours:** Burgundy, blush pink, and cream
- **Typography:** Serif headings with complementary readable body text
- **Layout:** Responsive, mobile-friendly
- **Navigation:** Sticky navbar with a primary appointment CTA

The existing approved frontend design, branding, and global container alignment must be preserved.

## 3. Website Structure

### Homepage Sections

1. Hero — `#hero`
2. About Us — `#about`
3. Services — `#services`
4. Why Choose Us — `#why-choose-us`
5. Portfolio — `#portfolio`
6. How It Works — `#how-it-works`
7. Pricing & Packages — `#pricing`
8. Customer Testimonials — `#testimonials`
9. Contact / Book an Appointment — `#contact`

### Navbar

The navbar contains seven section navigation links:

- About Us
- Services
- Why Choose Us
- Portfolio
- How It Works
- Pricing
- Testimonials

**Primary CTA:** Book an Appointment → `#contact`

A Home navigation link is intentionally omitted.

### Footer

The website includes a branded footer with relevant website navigation and business information.

### Additional Files

- `sitemap.html` — Human-readable HTML sitemap
- `sitemap.xml` — XML sitemap; public URL finalization pending
- `robots.txt` — Search crawler directives
- `.gitignore` — Git exclusions
- `README.md` — Repository overview
- `PROJECT-DOCUMENTATION.md` — Detailed project documentation

No additional website content pages are confirmed.

## 4. Technology Stack

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript

### Backend

- Google Apps Script
- Google Sheets
- Google Apps Script MailApp

### Development Tools

- Visual Studio Code
- Windows PowerShell
- Git — repository initialization pending
- GitHub — repository creation pending
- GitHub Pages — deployment pending

No React, Node.js, Express, MongoDB, or frontend build framework is required for the current website.

## 5. Project File Architecture

```text
glowcraft-studio/
├── assets/
│   ├── css/
│   │   ├── variables.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── header.css
│   │   ├── footer.css
│   │   ├── landing-page.css
│   │   └── responsive.css
│   ├── images/
│   └── js/
│       ├── main.js
│       ├── landing-page.js
│       └── components/
├── .gitignore
├── index.html
├── PROJECT-DOCUMENTATION.md
├── README.md
├── robots.txt
├── sitemap.html
└── sitemap.xml
```

The `assets/images/` directory contains organized image folders for the website sections and branding.

### Architecture Rules

- Preserve the existing `.container` layout convention.
- Preserve sticky navigation and section anchor behaviour.
- Maintain separate CSS and JavaScript files.
- Keep section-specific changes isolated.
- Do not overwrite unrelated components.
- Preserve the approved desktop and mobile designs.

## 6. Appointment Enquiry System

### Form Fields

The appointment form collects:

1. Customer name
2. Phone number
3. Email address
4. Selected service
5. Preferred appointment date
6. Preferred appointment time

### Phone Number Behaviour

- Default country code: `+91`
- International country codes are supported.
- Incomplete or invalid phone numbers are rejected.

### Backend Architecture

1. Visitor completes the appointment form.
2. Frontend validates the submitted information.
3. JavaScript sends the request to the Google Apps Script backend.
4. Backend validates and processes the request.
5. Appointment details are saved in Google Sheets.
6. Owner and customer email notifications are sent.
7. Frontend confirms successful receipt after backend save verification.
8. The form resets after confirmed success.

### Google Sheets

- **Spreadsheet Name:** GlowCraft Studio
- **Worksheet Name:** Data
- **Storage Purpose:** Appointment enquiry records
- **Owner Email Status:** Notification tested
- **Customer Email Status:** Notification tested

The spreadsheet stores appointment information, request identifiers, submission status, and email delivery statuses.

### Security and Reliability

The implementation includes:

- Frontend and backend validation
- Duplicate request protection
- Submission button protection against repeated clicks
- Spreadsheet formula-injection protection
- Request identifiers
- Confirmed-save response handling
- Error and uncertain-submission handling
- No public storage of private credentials

The Google Apps Script deployment belongs to GlowCraft Studio and must remain independent of other demonstration projects.

Do not include confidential account credentials or private access tokens in this document.

## 7. Backend Testing

The appointment enquiry workflow was tested during Master Prompt 09.

| Test                                  | Status |
| ------------------------------------- | ------ |
| Valid appointment submission          | PASSED |
| Google Sheets record creation         | PASSED |
| Owner email notification              | PASSED |
| Customer email notification           | PASSED |
| Successful frontend confirmation      | PASSED |
| Form reset after confirmed submission | PASSED |
| Empty required fields                 | PASSED |
| Invalid email address                 | PASSED |
| Incomplete +91 phone number           | PASSED |
| Valid international phone number      | PASSED |
| Past appointment date rejection       | PASSED |
| Rapid double-click protection         | PASSED |
| Temporary network failure handling    | PASSED |
| Duplicate request ID protection       | PASSED |

**Important:** These results reflect the completed local testing workflow. Public deployment testing remains pending.

## 8. Navigation and Functional Testing

### Completed Checks

- Navbar links and section destinations
- Primary appointment CTA navigation
- Homepage CTA navigation
- Appointment form validation
- Backend submission processing
- Spreadsheet record verification
- Email notification verification

### Pending Final Audit

- Complete responsive breakpoint testing
- Accessibility audit
- Keyboard navigation audit
- Performance testing
- Browser compatibility verification
- SEO and metadata audit
- Broken-link and missing-asset checks
- Live website functionality verification

These remaining checks belong to Master Prompt 11 and the post-deployment verification process.

## 9. SEO Configuration

### Implemented or Prepared

- Homepage SEO metadata
- Descriptive website content
- Semantic HTML structure
- Internal section navigation
- Human-readable HTML sitemap
- XML sitemap structure
- Robots crawler directives
- Favicon and brand assets

### Pending Deployment Verification

- Public canonical URL
- Final XML sitemap homepage URL
- Final sitemap reference in robots configuration
- Public Open Graph URL verification
- Social sharing image URL verification, where applicable
- Structured data validation, where implemented
- Public sitemap accessibility
- Search-engine indexing readiness

### Google Organic Sitelinks

The website uses meaningful navigation and internal linking to support search-engine understanding.

Google organic sitelinks are generated by search engines and cannot be guaranteed.

## 10. Google Search Console and Analytics

| Configuration                      | Status  |
| ---------------------------------- | ------- |
| Google Search Console property     | PENDING |
| Website ownership verification     | PENDING |
| XML sitemap submission             | PENDING |
| Google Analytics 4                 | PENDING |
| Analytics measurement verification | PENDING |

Do not add unverified measurement IDs or property identifiers.

## 11. GitHub Repository and Deployment

- **GitHub Repository URL:** NOT AVAILABLE
- **GitHub Pages URL:** PENDING DEPLOYMENT
- **Official Website Domain:** NOT AVAILABLE
- **Git Repository Initialized:** No — pending
- **Hosting Platform:** GitHub Pages — planned
- **Public Website Status:** PENDING DEPLOYMENT
- **Live Website Verification:** UNVERIFIED

### Deployment Requirements

Master Prompt 12 will handle:

1. Git repository initialization.
2. GitHub repository creation or connection.
3. Initial commit and push.
4. GitHub Pages configuration.
5. Public website URL verification.
6. Canonical URL and sitemap finalization.
7. Robots configuration finalization.
8. Public navigation and appointment form testing.
9. Final documentation updates.
10. Google Drive backup.

Do not assume that a predicted GitHub Pages URL is already active.

## 12. Sitemap and Robots Configuration

### HTML Sitemap

- **File:** `sitemap.html`
- **Status:** Updated for GlowCraft Studio
- **Purpose:** Human-readable navigation to existing website content

### XML Sitemap

- **File:** `sitemap.xml`
- **Status:** Structure prepared
- **Canonical Homepage URL:** PENDING DEPLOYMENT
- **Search Engine Submission:** PENDING

The single-page website should use its canonical homepage URL in the XML sitemap.

Homepage section anchors must not be listed as separate XML sitemap URLs.

### Robots

- **File:** `robots.txt`
- **Current Rules:** General crawler access allowed
- **Sitemap Directive:** PENDING PUBLIC URL VERIFICATION

GitHub Pages repository-based hosting must be considered when verifying robots behaviour.

## 13. Git Configuration

- **File:** `.gitignore`
- **Status:** Prepared
- **Git Repository:** Not yet initialized
- **Exclusion Verification:** PENDING

The ignore configuration is intended to protect local credentials, temporary files, logs, and irrelevant development output.

Required website source files and public assets must remain available for GitHub Pages deployment.

Git exclusion behaviour will be verified after repository initialization.

## 14. Business Information

- **Business Name:** GlowCraft Studio
- **Category:** Salon & Spa
- **Location:** Andheri West, Mumbai – 400053, Maharashtra, India
- **Phone:** +91 98765 43210
- **Email:** hello@glowcraftstudio.example
- **Business Information Status:** Demonstration information

These contact details are fictional demonstration details.

## 15. Maintenance Requirements

### Frontend

- Keep service descriptions and pricing current.
- Check navigation links after structural changes.
- Optimize images and monitor page performance.
- Maintain responsive layouts.
- Review accessibility periodically.

### Backend

- Monitor Google Apps Script execution logs.
- Monitor Google Sheets storage.
- Monitor email notification failures.
- Review Apps Script quotas and permissions.
- Retest the enquiry workflow after backend changes.
- Preserve duplicate-submission protection.

### Repository

- Maintain appropriate `.gitignore` rules.
- Review changes before committing.
- Keep confidential files out of the public repository.
- Verify GitHub Pages after deployments.

## 16. Backup Status

- **Google Drive Backup:** PENDING
- **Backup Completion Date:** NOT AVAILABLE
- **Planned Backup Stage:** Master Prompt 12

A backup must not be marked completed until its successful upload has been confirmed.

## 17. Project Milestone Status

| Milestone                              | Status                    |
| -------------------------------------- | ------------------------- |
| Business information and branding      | COMPLETED                 |
| Homepage structure                     | COMPLETED                 |
| Frontend section development           | COMPLETED                 |
| Navigation and CTA testing             | VERIFIED                  |
| Appointment backend integration        | VERIFIED                  |
| Google Sheets integration              | VERIFIED                  |
| Owner and customer email notifications | VERIFIED                  |
| HTML sitemap preparation               | COMPLETED                 |
| XML sitemap structure                  | COMPLETED                 |
| Robots configuration preparation       | COMPLETED                 |
| Git ignore configuration               | COMPLETED                 |
| Project documentation                  | PENDING SAVE CONFIRMATION |
| Complete website audit — Prompt 11     | PENDING                   |
| GitHub repository setup                | PENDING                   |
| GitHub Pages deployment                | PENDING                   |
| Public website verification            | PENDING                   |
| Google Search Console                  | PENDING                   |
| Google Analytics 4                     | PENDING                   |
| Google Drive backup                    | PENDING                   |

## 18. Remaining Workflow

### Master Prompt 10

- Complete project documentation.
- Confirm consistency across the five configuration files.
- Identify deployment-dependent information.
- Obtain final approval.

### Master Prompt 11

- Complete Website Audit & Quality Assurance.

### Master Prompt 12

- GitHub repository and GitHub Pages deployment.
- Verify public website functionality.
- Finalize canonical URLs, sitemap, and robots references.
- Update documentation with confirmed deployment information.
- Complete Google Drive backup.

---

**Documentation Status:** Prepared for pre-deployment review.

**Website Status:** Local development and backend integration completed; final audit and public deployment pending.
