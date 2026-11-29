import os
import sys
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, Preformatted, HRFlowable
)
from reportlab.pdfgen import canvas
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

# Numbered Canvas for PDF
class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_number(self, page_count):
        if self._pageNumber == 1:
            return  # Skip page number on cover page
        self.saveState()
        self.setFont("Helvetica", 9)
        self.setFillColor(colors.HexColor("#596560"))
        
        # Header rule & text
        self.setStrokeColor(colors.HexColor("#D5E0DA"))
        self.setLineWidth(0.5)
        self.line(40, 800, 555, 800)
        self.drawString(40, 805, "EVPlugin Jaipur – UI/UX Transformation Report & Source Code (HSB ED2112)")
        
        # Footer rule & text
        self.line(40, 45, 555, 45)
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(555, 32, page_text)
        self.drawString(40, 32, "Confidential • Academic Submission • Ms. Avni Mathur")
        self.restoreState()

def build_pdf(filename="EVPlugin_Jaipur_UI_UX_Report_and_Code.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=A4,
        leftMargin=40,
        rightMargin=40,
        topMargin=50,
        bottomMargin=50
    )

    styles = getSampleStyleSheet()

    # Custom styles
    primary_green = colors.HexColor("#145C43")
    secondary_green = colors.HexColor("#20A477")
    dark_text = colors.HexColor("#202824")
    muted_text = colors.HexColor("#596560")
    code_bg = colors.HexColor("#F4F6F5")

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=primary_green,
        alignment=1, # Center
        spaceAfter=8
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=12,
        leading=16,
        textColor=muted_text,
        alignment=1,
        spaceAfter=20
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=16,
        leading=20,
        textColor=primary_green,
        spaceBefore=14,
        spaceAfter=8,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=secondary_green,
        spaceBefore=10,
        spaceAfter=6,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['BodyText'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=14,
        textColor=dark_text,
        spaceAfter=6
    )

    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=dark_text,
        leftIndent=15,
        spaceAfter=4
    )

    callout_style = ParagraphStyle(
        'Callout_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor("#145C43"),
        backColor=colors.HexColor("#E8F3EE"),
        borderColor=colors.HexColor("#20A477"),
        borderWidth=1,
        borderPadding=6,
        spaceBefore=6,
        spaceAfter=8,
        borderRadius=4
    )

    code_title_style = ParagraphStyle(
        'CodeTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        textColor=colors.HexColor("#145C43"),
        backColor=colors.HexColor("#E2E8E4"),
        borderPadding=4,
        spaceBefore=10,
        spaceAfter=2
    )

    code_body_style = ParagraphStyle(
        'CodeBody',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=7,
        leading=9.5,
        textColor=colors.HexColor("#1E2824")
    )

    story = []

    # ================= COVER / TITLE =================
    story.append(Spacer(1, 40))
    story.append(Paragraph("CASE STUDY TRANSFORMATION REPORT", ParagraphStyle('CoverSub', fontName='Helvetica-Bold', fontSize=11, leading=14, textColor=secondary_green, alignment=1)))
    story.append(Spacer(1, 10))
    story.append(Paragraph("EVPlugin Jaipur: Redesigning the Public EV Charging Experience", title_style))
    story.append(Paragraph("A Human-Centric UI/UX Redesign Grounded in Dieter Rams Principles & Cognitive Load Theory", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=primary_green, spaceBefore=5, spaceAfter=20))

    # Metadata Table
    meta_data = [
        [Paragraph("<b>Course:</b> HSB ED2112 – Introduction to UI/UX", body_style), Paragraph("<b>Academic Year:</b> 2026-28 (Term II)", body_style)],
        [Paragraph("<b>Faculty:</b> Ms. Avni Mathur (Founder, Foray Consulting)", body_style), Paragraph("<b>Student:</b> Ankita Srivastav (ankitasrivastav141)", body_style)],
        [Paragraph("<b>Live Prototype:</b> http://localhost:5173/", body_style), Paragraph("<b>GitHub Repository:</b> https://github.com/Ankitasrivastav141/EVPlugin-Jaipur", body_style)],
        [Paragraph("<b>Framework Focus:</b> Dieter Rams • Gestalt Laws • Cognitive Load", body_style), Paragraph("<b>Target Viewport:</b> Mobile Smartphone (390 × 844 px)", body_style)]
    ]
    meta_table = Table(meta_data, colWidths=[255, 260])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#F8FAF7")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#D5E0DA")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#E8ECE9")),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 25))

    # ================= 1. EXECUTIVE SUMMARY & TELEMETRY =================
    story.append(Paragraph("1. Executive Summary & Local Business Context", h1_style))
    story.append(Paragraph(
        "<b>EVPlugin Jaipur</b> operates 180+ public EV fast-charging hubs across Jaipur—spanning commercial districts "
        "(C-Scheme, Malviya Nagar, Vaishali Nagar, Sitapura Industrial Area), heritage tourist corridors (Amer Road, JLN Marg), "
        "and major highways (NH-48, Ajmer Road, Tonk Road). Despite surging EV adoption driven by daily office commuters, commercial "
        "fleets, and weekend road-trippers from Delhi-NCR, the legacy application suffered from an alarming <b>session completion rate of just 11.9%</b> "
        "(representing an 88.1% user abandonment rate across the funnel).",
        body_style
    ))
    story.append(Paragraph(
        "<b>Root Cause Diagnosis:</b> Legacy management treated the app as a generic desktop payment utility, completely failing to account for "
        "Jaipur's environmental realities (extreme summer heat exceeding 45°C+), mall basement cellular dead-zones, rampant non-EV parking "
        "encroachment (ICE-ing), and cognitive friction imposed by deceptive dark patterns and technical jargon.",
        body_style
    ))

    # Funnel Table
    funnel_data = [
        [Paragraph("<b>Funnel Stage</b>", body_style), Paragraph("<b>UUs</b>", body_style), Paragraph("<b>Drop Rate</b>", body_style), Paragraph("<b>Telemetry Signal & Ground Reality</b>", body_style)],
        [Paragraph("1. App Open / Map View", body_style), Paragraph("40,000", body_style), Paragraph("—", body_style), Paragraph("68% open while stuck in peak JLN Marg / Tonk Road traffic or under 20% battery.", body_style)],
        [Paragraph("2. Station Search & Filter", body_style), Paragraph("26,000", body_style), Paragraph("35.0%", body_style), Paragraph("High rage-tapping on MI Road pins; unable to distinguish occupied vs broken bays.", body_style)],
        [Paragraph("3. Charger Reservation / Arrival", body_style), Paragraph("12,000", body_style), Paragraph("54.0%", body_style), Paragraph("31% arrive at a 'green' hub (WTP / Sitapura) only to find a petrol vehicle blocking the EV bay.", body_style)],
        [Paragraph("4. Plug-in & Handshake", body_style), Paragraph("7,500", body_style), Paragraph("37.5%", body_style), Paragraph("Sun-faded QR codes, 10-digit manual entry, and mandatory ₹1,000 wallet load fail in zero-network basements.", body_style)],
        [Paragraph("5. Completed Charge & Receipt", body_style), Paragraph("4,750", body_style), Paragraph("36.7%", body_style), Paragraph("40% support calls involve stuck wallet holds and unannounced 50% heat throttling.", body_style)],
    ]
    funnel_table = Table(funnel_data, colWidths=[120, 45, 55, 295])
    funnel_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#145C43")),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('ALIGN', (1,0), (2,-1), 'CENTER'),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5D0")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#F8FAF7")]),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
    ]))
    for row in range(len(funnel_data)):
        if row == 0:
            for col in range(len(funnel_data[row])):
                funnel_data[row][col].style.textColor = colors.white
    story.append(funnel_table)
    story.append(Spacer(1, 15))

    # ================= 2. CORE CUSTOMER VOICES & REDESIGN SOLUTIONS =================
    story.append(Paragraph("2. Voice of the Customer (VoC) & Architectural Solutions", h1_style))
    voc_items = [
        ("1. Blocked Bays (ICE-ing):", 
         "\"The app showed 2 fast chargers free near Gaurav Tower, so I took a U-turn in peak traffic—one EV charger was broken, a diesel SUV was parked in the other.\"",
         "Solution: Strict structural separation between Charger Status and Parking Bay Status. Ground sensors verify occupancy. When blocked (e.g., WTP), the app proactively disables booking and offers 1-tap re-routing to Gaurav Tower Central Hub (0.6 km). [Nielsen Heuristics: Error Prevention & Match to Real World]"),
        
        ("2. Extreme Summer Heat (45°C+):",
         "\"I plugged in at an open highway hub on Ajmer Road at 2 PM with family—no shade, no café, and charging speed dropped 50% without warning.\"",
         "Solution: Upfront Shaded Canopy indicator, air-conditioned lounge badge, and transparent thermal telemetry: '43°C Heat-Adjusted Safe Speed: Charging throttled to 42 kW to preserve battery life.' [Dieter Rams: Honest Design; Nielsen: Visibility of System Status]"),
        
        ("3. Basement Cellular Drop-off:",
         "\"In mall basements in Malviya Nagar, mobile data drops—the app spins endlessly trying to validate a ₹1,000 wallet balance.\"",
         "Solution: Basement-Ready Offline Token Authentication. Pre-authenticated local Bluetooth/NFC handshake starts charging instantly without requiring an active cloud wallet check. [Resilient / Probabilistic UX]"),
        
        ("4. Language & Technical Jargon Friction:",
         "\"Our cab drivers in Sitapura don't understand 'OCPP Handshake Error' or 'CCS2.' Give them simple Hindi visual cues and direct fleet billing.\"",
         "Solution: Full bilingual toggle (English ⇄ हिंदी). Elimination of technical acronyms, replaced by plain visual labels ('फास्ट प्लग', 'चालू है', 'खाली पार्किंग') and dedicated 1-tap Fleet/Company Account checkout. [B2C vs B2B2C Strategy]"),
         
        ("5. Deceptive Dark Patterns:",
         "\"Users complain of pre-checked 'EVPluginPass ₹499/month' add-ons during checkout and guilt-tripping opt-out links.\"",
         "Solution: 100% ethical, transparent checkout: Zero forced wallet top-ups (₹0 minimum deposit) and zero preselected subscriptions. Clear itemized breakdown: ₹308 energy + 5% GST = ₹323 Total Payable. [Deceptive Pattern Elimination: Anti-Sneaking Preselection]")
    ]

    for title, quote, sol in voc_items:
        story.append(Paragraph(f"<b>{title}</b> <i>{quote}</i>", body_style))
        story.append(Paragraph(f"<b>→ Redesign Fix:</b> {sol}", callout_style))
    story.append(Spacer(1, 10))

    # ================= 3. COMPREHENSIVE BEFORE VS AFTER =================
    story.append(PageBreak())
    story.append(Paragraph("3. Comprehensive Comparison: Legacy App vs Redesigned Prototype", h1_style))
    
    comp_data = [
        [Paragraph("<b>Dimension</b>", body_style), Paragraph("<b>Legacy EVPlugin Jaipur (Before)</b>", body_style), Paragraph("<b>Redesigned Prototype (After)</b>", body_style), Paragraph("<b>Course Principle Integration</b>", body_style)],
        
        [Paragraph("<b>Information Architecture</b>", body_style),
         Paragraph("Fragmented 13-screen flow. Cluttered home dashboard with 8 stacked cards, dense filter pills, and heavy scrolling.", body_style),
         Paragraph("Streamlined 4-screen linear flow. Full-height map with single recommended hub card. Zero internal vertical scrolling.", body_style),
         Paragraph("[Cognitive Load Theory: Extraneous Load Elimination]<br/>[Chunking & Progressive Disclosure]", body_style)],
        
        [Paragraph("<b>Parking vs Charger Reality</b>", body_style),
         Paragraph("Treated charger and parking as identical. Displayed 'Available' even when a petrol car physically blocked the EV slot.", body_style),
         Paragraph("Independent dual status: Charger Availability (Plugs Free) vs Bay Availability (Ground Sensor). 1-tap auto-reroute if blocked.", body_style),
         Paragraph("[Match Between System & Real World]<br/>[Nielsen: Error Prevention]", body_style)],
        
        [Paragraph("<b>Thermal Reality (45°C+)</b>", body_style),
         Paragraph("Ignored Jaipur heat. Unannounced 50% speed drops caused severe battery overheating and driver anger.", body_style),
         Paragraph("Upfront Shaded Canopy indicator. Live thermal tracker explains heat-adjusted charging speed and protects battery.", body_style),
         Paragraph("[Dieter Rams: Honest Design]<br/>[Visibility of System Status]", body_style)],
         
        [Paragraph("<b>Network & Basement Auth</b>", body_style),
         Paragraph("Cloud-locked wallet validation; app freezes endlessly in zero-network underground mall parking.", body_style),
         Paragraph("Offline Token Authentication. Local Bluetooth/NFC handshake initiates session without cloud wallet check.", body_style),
         Paragraph("[Graceful Degradation]<br/>[Resilient / Probabilistic UX]", body_style)],
         
        [Paragraph("<b>Charger Identification</b>", body_style),
         Paragraph("Solely reliant on sun-faded QR codes; fallback required typing an intimidating 10-digit alphanumeric serial.", body_style),
         Paragraph("3-way frictionless fallback: Camera QR scanner (torch toggle) → Short 3-digit code (#101) → 1-tap nearby pillar picker.", body_style),
         Paragraph("[Recognition over Recall]<br/>[Principle of Least Effort]", body_style)],
         
        [Paragraph("<b>Billing Transparency</b>", body_style),
         Paragraph("Forced ₹1,000 wallet recharge. Preselected ₹499/mo subscription add-on with guilt-tripping opt-out.", body_style),
         Paragraph("100% itemized transparency: ₹308 (22 kWh) + ₹15 GST = ₹323. Anti-duplicate payment. 1-tap UPI, Card, and Fleet account.", body_style),
         Paragraph("[Deceptive Pattern Elimination]<br/>[Ethical UI/UX Practice]", body_style)],
         
        [Paragraph("<b>Accessibility & Inclusivity</b>", body_style),
         Paragraph("Technical jargon (OCPP, CCS2, Mode 4). Low-contrast small text; status communicated by color alone.", body_style),
         Paragraph("Bilingual (English ⇄ हिंदी). 18px body text, 56px touch targets, dual textual + icon status badges for 55+ seniors.", body_style),
         Paragraph("[WCAG 2.1 AAA Accessibility]<br/>[Universal Design Principles]", body_style)]
    ]

    comp_table = Table(comp_data, colWidths=[90, 130, 150, 145])
    comp_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), primary_green),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5D0")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#F8FAF7")]),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    for col in range(len(comp_data[0])):
        comp_data[0][col].style.textColor = colors.white
    story.append(comp_table)
    story.append(Spacer(1, 15))

    # ================= 4. THE 4 CORE SCREENS DETAILED =================
    story.append(Paragraph("4. Architectural Breakdown of the 4 Core Screens", h1_style))
    story.append(Paragraph(
        "Following Ms. Avni Mathur's curriculum on <i>Flow in User Experience</i> and <i>Dieter Rams' Commandment 'Less, but better'</i>, "
        "the application eliminates extraneous cognitive load by structuring the charging journey into 4 clean, single-touch screens "
        "optimized strictly for a 390 × 844 px smartphone viewport:",
        body_style
    ))

    screens_data = [
        ("Screen 1: Intelligent Jaipur Station Discovery Map",
         "• Full-height SVG map centered on Jaipur's primary EV hubs (C-Scheme, WTP, Malviya Nagar GT, Vaishali Nagar, Mansarovar, Sitapura, Tonk Road, Airport).\n"
         "• Unified top floating search pill combining location search with live vehicle battery level (⚡ 35%).\n"
         "• Single recommended hub card displaying distance, charger status (3 Plugs Free), ground-sensor verified bay status, and shade indicator.\n"
         "• Primary Action: Single touch on 'Charge Here →' transitions seamlessly to Screen 2. Progressive disclosure drawer ('All 8 Hubs') only opens when explicitly requested."),
        
        ("Screen 2: Station Detail, Shade/Amenity & Live Reliability Screen",
         "• Core Ground Reliability Check: Explicitly separates Charger Status (60 kW Fast DC) from Parking Status (Ground Sensor Verified Empty Bay).\n"
         "• ICE-ing Problem Solver: At WTP South Wing, when a petrol vehicle blocks the bay, the system alerts the driver and renders a 1-tap re-route switch to Gaurav Tower Central Hub (0.6 km away).\n"
         "• 45°C Heat & Amenity Badge: Shaded Canopy verification, AC Lounge, Clean Restrooms, and nearby Café.\n"
         "• Basement-Ready Indicator: Active local token authentication indicator reassuring drivers in underground parking.\n"
         "• Primary Action: 1-Tap 'Reserve Charger →' advancing directly to checkout."),
        
        ("Screen 3: 1-Tap Plug-in & Transparent UPI/Fleet Checkout Screen",
         "• Automatic Pillar Identification: Auto-assigns optimal pillar (JP-CS-01 #101) with 3-way frictionless fallback (Camera QR scanner with torch toggle, manual 3-digit code entry, or nearby pillar picker).\n"
         "• Deceptive Pattern Elimination: Explicit guarantee banner '✓ No ₹1,000 wallet lock-in • ✓ No ₹499 subscription trap'.\n"
         "• Itemized Transparency: 22 kWh @ ₹14/kWh = ₹308.00 + 5% GST (₹15.00) = Total ₹323.00.\n"
         "• 1-Tap Payment Selector: UPI (Google Pay, PhonePe, Paytm), Debit/Credit Card, and corporate Fleet Account billing.\n"
         "• Primary Action: 'Pay ₹323 & Start Charging →'."),
        
        ("Screen 4: Live Charging Status (Thermal/Cost Tracker) & Digital Receipt",
         "• Minimalist Circular Battery Gauge: Large, legible percentage (ticking upwards from 42%) with pulsating charging ring.\n"
         "• 43°C Heat Slowdown Advisory: Calming transparency alert: 'High temperature may slow down charging to protect battery health. Charging speed throttled to 42 kW.'\n"
         "• 4 Live Telemetry Metrics: Energy Consumed (kWh), Live Speed (kW DC), Time Remaining to 80%, and Accrued Cost.\n"
         "• Single-Touch Termination: Large 'Stop Charging' button with confirmation modal preventing accidental termination.\n"
         "• Clean Digital Receipt: Itemized station name, pillar ID, energy consumed, duration, transaction ID, and 1-tap PDF receipt download.")
    ]

    for title, desc in screens_data:
        story.append(Paragraph(f"<b>{title}</b>", h2_style))
        for line in desc.split('\n'):
            story.append(Paragraph(line, bullet_style))
    story.append(Spacer(1, 15))

    # ================= 5. HSB COURSE FRAMEWORKS INTEGRATION =================
    story.append(PageBreak())
    story.append(Paragraph("5. HSB ED2112 Course Frameworks & Theoretical Grounding", h1_style))
    story.append(Paragraph(
        "To satisfy the academic criteria of HSB ED2112, every architectural and visual decision is grounded in the core modules "
        "taught by Ms. Avni Mathur:",
        body_style
    ))

    frameworks = [
        ("Module 1: Dieter Rams' 10 Timeless Commandments",
         "• Less, but better (Weniger, aber besser): The redesign removes 8 stacked cards, dense filter chips, and nested menus from Home, focusing on 1 map and 1 primary station card.\n"
         "• Good design is honest: Eliminates deceptive preselected ₹499 monthly passes and hidden ₹1,000 wallet balance minimums.\n"
         "• Good design is unobtrusive: Evaluator test tools (ICE-ing, QR Fail, Battery alerts) are tucked into an unobtrusive 'Test Modes' drawer, keeping the user interface pure."),
        
        ("Module 2: Jesse James Garrett's 5 Elements of UX",
         "• Strategy: Resolve Jaipur's 88.1% drop-off by bridging business revenue requirements with driver survival needs.\n"
         "• Scope: Prioritize real-time bay sensor reliability, heat protection, and offline token auth over cosmetic bloat.\n"
         "• Structure: Single-touch linear flow (Discovery → Reliability Check → 1-Tap Checkout → Live Charging).\n"
         "• Skeleton: Strict visual grouping separating Charger Status from Parking Bay Status.\n"
         "• Surface: High-contrast palette (#145C43 Forest Green, #20A477 Emerald, #F8FAF7 Off-White) and 18px legible typography."),
        
        ("Module 4: User Psychology & Behavioral Principles",
         "• Principle of Least Effort: Efficiency = Reward / Effort. The redesign minimizes physical and cognitive effort: drivers can initiate a charge in 3 taps.\n"
         "• Mental Models: 68% of users open the app in peak traffic or under 20% battery. Their mental model is 'Where can I plug in right now without a petrol car blocking me?'\n"
         "• Emotional Contagion & Anxiety Mitigation: High-contrast green reassurance badges ('Ground Sensor Verified') and transparent heat advisories replace rage-inducing uncertainty."),
        
        ("Module 6: Information Architecture & Cognitive Load",
         "• Eliminating Extraneous Cognitive Load: Removing redundant borders, decorative icons, and multiple stacked banners.\n"
         "• Chunking: Breaking the complex charging workflow into 4 distinct, digestible decision stages.\n"
         "• Progressive Disclosure: Secondary details (detailed pillar serials, full station lists) are revealed only upon user action.\n"
         "• Recognition over Recall: Prominently showing 3-digit pillar numbers (#101) eliminates the burden of memorizing 10-digit serial numbers."),
        
        ("Module 7: Visual Order & Gestalt Laws",
         "• Figure/Ground: The full-height Jaipur map forms the stable ground; floating search and bottom cards form the interactive figure.\n"
         "• Law of Proximity: Charger speed, bay sensor status, and shade canopy are grouped in a unified 3-column container.\n"
         "• Law of Similarity: Consistent pill-shaped badges represent status across all screens (Green for Available, Red for Blocked)."),
        
        ("Module 10: Usability & Design Audits (Jakob Nielsen's Heuristics)",
         "• Visibility of System Status: Live thermal tracking (43°C speed adjustment) and animated charging progress ring.\n"
         "• Match between System and Real World: Reflecting the physical reality of petrol car encroachment (ICE-ing) in software.\n"
         "• Error Prevention: Proactively disabling the 'Reserve' button when a bay is blocked and offering an instant alternative.\n"
         "• Deceptive Pattern Elimination: Eradication of Sneaking Preselection and Confirmshaming.")
    ]

    for title, desc in frameworks:
        story.append(Paragraph(f"<b>{title}</b>", h2_style))
        for line in desc.split('\n'):
            story.append(Paragraph(line, bullet_style))
    story.append(Spacer(1, 15))

    # Google HEART Framework Table
    story.append(Paragraph("Google HEART Framework Measurement Plan (Post-Launch ROI)", h2_style))
    heart_data = [
        [Paragraph("<b>Category</b>", body_style), Paragraph("<b>Goal</b>", body_style), Paragraph("<b>Signal</b>", body_style), Paragraph("<b>Target Metric</b>", body_style)],
        [Paragraph("<b>Happiness</b>", body_style), Paragraph("Eliminate charging anxiety & rage-quits.", body_style), Paragraph("In-app CSAT rating & zero complaints on blocked bays.", body_style), Paragraph("CSAT > 4.6 / 5.0; 80% drop in support calls.", body_style)],
        [Paragraph("<b>Engagement</b>", body_style), Paragraph("Drive regular weekly commuter charging.", body_style), Paragraph("Charging sessions per registered EV user.", body_style), Paragraph("≥ 3.2 sessions/week per active commuter.", body_style)],
        [Paragraph("<b>Adoption</b>", body_style), Paragraph("Rapid onboarding of Jaipur daily commuters.", body_style), Paragraph("First-time session initiation after app install.", body_style), Paragraph("≥ 70% first-week session activation.", body_style)],
        [Paragraph("<b>Retention</b>", body_style), Paragraph("Sustain long-term charging habits.", body_style), Paragraph("30-day and 90-day repeat charging frequency.", body_style), Paragraph("≥ 65% 90-day retention rate.", body_style)],
        [Paragraph("<b>Task Success</b>", body_style), Paragraph("Maximize session completion rate.", body_style), Paragraph("Successful plug-in, charge, and payment completion.", body_style), Paragraph("Completion rate surges from <b>11.9% to ≥ 78%</b>.", body_style)],
    ]
    heart_table = Table(heart_data, colWidths=[80, 130, 155, 150])
    heart_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), primary_green),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5D0")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#F8FAF7")]),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    for col in range(len(heart_data[0])):
        heart_data[0][col].style.textColor = colors.white
    story.append(heart_table)
    story.append(Spacer(1, 20))

    # ================= 6. APPENDIX: COMPLETE APPLICATION SOURCE CODE =================
    story.append(PageBreak())
    story.append(Paragraph("6. Appendix: Complete Application Source Code", h1_style))
    story.append(Paragraph(
        "Below is the complete, unabridged production source code of the EVPlugin Jaipur mobile application prototype, "
        "including all React components, simulation logic, bilingual dictionaries, and responsive styling:",
        body_style
    ))

    code_files = [
        ("src/App.jsx", "C:/Users/Ankita/Desktop/UI UX/src/App.jsx"),
        ("src/components/PhoneFrame.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/PhoneFrame.jsx"),
        ("src/components/JaipurMap.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/JaipurMap.jsx"),
        ("src/components/BottomNav.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/BottomNav.jsx"),
        ("src/components/screens/HomeScreen.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/screens/HomeScreen.jsx"),
        ("src/components/screens/StationDetailScreen.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/screens/StationDetailScreen.jsx"),
        ("src/components/screens/ReservePaymentScreen.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/screens/ReservePaymentScreen.jsx"),
        ("src/components/screens/LiveChargingScreen.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/screens/LiveChargingScreen.jsx"),
        ("src/components/screens/BookingsScreen.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/screens/BookingsScreen.jsx"),
        ("src/components/screens/ProfileScreen.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/screens/ProfileScreen.jsx"),
        ("src/components/modals/BatteryAlertModal.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/modals/BatteryAlertModal.jsx"),
        ("src/components/modals/ReportIssueModal.jsx", "C:/Users/Ankita/Desktop/UI UX/src/components/modals/ReportIssueModal.jsx"),
        ("src/data/stations.js", "C:/Users/Ankita/Desktop/UI UX/src/data/stations.js"),
        ("src/data/translations.js", "C:/Users/Ankita/Desktop/UI UX/src/data/translations.js"),
        ("src/index.css", "C:/Users/Ankita/Desktop/UI UX/src/index.css"),
        ("index.html", "C:/Users/Ankita/Desktop/UI UX/index.html"),
        ("package.json", "C:/Users/Ankita/Desktop/UI UX/package.json"),
    ]

    for display_name, file_path in code_files:
        if os.path.exists(file_path):
            with open(file_path, "r", encoding="utf-8") as f:
                content = f.read()
            story.append(Paragraph(f"File: {display_name}", code_title_style))
            
            # Format content in preformatted chunks of ~60 lines to avoid page overflow
            lines = content.split('\n')
            chunk_size = 55
            for i in range(0, len(lines), chunk_size):
                chunk = "\n".join(lines[i:i+chunk_size])
                # Clean up xml-incompatible chars
                chunk_clean = chunk.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
                story.append(Preformatted(chunk_clean, code_body_style))
                story.append(Spacer(1, 2))

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Successfully generated PDF: {filename}")

def build_docx(filename="EVPlugin_Jaipur_UI_UX_Report.docx"):
    doc = docx.Document()
    
    # Page Setup
    for section in doc.sections:
        section.top_margin = Inches(0.8)
        section.bottom_margin = Inches(0.8)
        section.left_margin = Inches(0.8)
        section.right_margin = Inches(0.8)

    # Title
    p_title = doc.add_paragraph()
    run_title = p_title.add_run("CASE STUDY TRANSFORMATION REPORT\nEVPlugin Jaipur: Redesigning the Public EV Charging Experience")
    run_title.font.name = 'Helvetica'
    run_title.font.size = Pt(20)
    run_title.font.bold = True
    run_title.font.color.rgb = RGBColor(20, 92, 67) # Forest Green
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER

    p_sub = doc.add_paragraph()
    run_sub = p_sub.add_run("Course: HSB ED2112 (Introduction to UI/UX) • Faculty: Ms. Avni Mathur\nStudent: Ankita Srivastav (ankitasrivastav141) • Academic Year: 2026-28\nGitHub: https://github.com/Ankitasrivastav141/EVPlugin-Jaipur • Live Prototype: http://localhost:5173/")
    run_sub.font.size = Pt(10)
    run_sub.font.color.rgb = RGBColor(89, 101, 96)
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER

    doc.add_heading("1. Executive Summary & Context", level=1)
    doc.add_paragraph(
        "EVPluginJaipur operates 180+ public EV fast-charging hubs across Jaipur—spanning commercial districts "
        "(C-Scheme, Malviya Nagar, Vaishali Nagar, Sitapura Industrial Area), heritage tourist circuits (Amer Road, JLN Marg), "
        "and major highways (NH-48, Ajmer Road, Tonk Road). Despite surging EV adoption, session completion rate in Jaipur "
        "stood at just 11.9% (an 88.1% drop-off across the conversion funnel). Legacy management treated the app as a generic "
        "payment utility, failing to account for Jaipur's extreme summer heat (45°C+), patchy basement parking connectivity, "
        "petrol vehicle encroachment (ICE-ing), and cognitive friction imposed by deceptive dark patterns and technical jargon."
    )

    doc.add_heading("2. Before vs After Comparison & Framework Integration", level=1)
    table = doc.add_table(rows=1, cols=4)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr_cells = table.rows[0].cells
    hdr_cells[0].text = "Dimension"
    hdr_cells[1].text = "Legacy App (Before)"
    hdr_cells[2].text = "Redesigned Prototype (After)"
    hdr_cells[3].text = "Course Framework Integration"

    comp_items = [
        ("Information Architecture", "Fragmented 13-screen flow. Cluttered home with 8 stacked cards, dense filter pills, and heavy vertical scrolling.", "Streamlined 4-screen linear flow. Full-height map with single recommended hub card. Zero internal scrolling.", "[Cognitive Load Theory: Extraneous Load Elimination]\n[Chunking & Progressive Disclosure]"),
        ("Parking vs Charger Status", "Treated charger and parking as identical. Displayed 'Available' even when a petrol car physically blocked the EV slot.", "Independent dual status: Charger Availability (Plugs Free) vs Bay Availability (Ground Sensor). 1-tap auto-reroute if blocked.", "[Match Between System & Real World]\n[Nielsen: Error Prevention]"),
        ("Thermal Reality (45°C+)", "Ignored Jaipur heat. Unannounced 50% speed drops caused severe battery overheating and driver anger.", "Upfront Shaded Canopy indicator. Live thermal tracker explains heat-adjusted charging speed and protects battery.", "[Dieter Rams: Honest Design]\n[Visibility of System Status]"),
        ("Basement Network Drop", "Cloud-locked wallet validation; app freezes endlessly in zero-network underground mall parking.", "Offline Token Authentication. Local Bluetooth/NFC handshake initiates session without cloud wallet check.", "[Graceful Degradation]\n[Resilient / Probabilistic UX]"),
        ("Charger Identification", "Solely reliant on sun-faded QR codes; fallback required typing an alphanumeric 10-digit serial.", "3-way frictionless fallback: Camera QR scanner (torch toggle) → Short 3-digit code (#101) → 1-tap nearby pillar picker.", "[Recognition over Recall]\n[Principle of Least Effort]"),
        ("Billing Transparency", "Forced ₹1,000 wallet recharge. Preselected ₹499/mo subscription add-on with guilt-tripping opt-out.", "100% itemized transparency: ₹308 (22 kWh) + ₹15 GST = ₹323. Anti-duplicate payment. 1-tap UPI, Card, and Fleet account.", "[Deceptive Pattern Elimination]\n[Ethical UI/UX Practice]"),
        ("Accessibility & Inclusivity", "Technical jargon (OCPP, CCS2, Mode 4). Low-contrast small text; status communicated by color alone.", "Bilingual (English ⇄ हिंदी). 18px body text, 56px touch targets, dual textual + icon status badges for 55+ seniors.", "[WCAG 2.1 AAA Accessibility]\n[Universal Design Principles]")
    ]

    for dim, before, after, fw in comp_items:
        row_cells = table.add_row().cells
        row_cells[0].text = dim
        row_cells[1].text = before
        row_cells[2].text = after
        row_cells[3].text = fw

    doc.add_heading("3. The 4 Core Screens Detailed", level=1)
    doc.add_paragraph("• Screen 1: Home / Intelligent Jaipur Station Discovery Map (Full-height map, unified search + battery pill, single recommended hub card, zero scrolling).")
    doc.add_paragraph("• Screen 2: Station Detail, Shade/Amenity & Live Reliability Screen (Separation of charger vs parking status, ICE-ing detection with auto-reroute to Gaurav Tower, 45°C shade protection).")
    doc.add_paragraph("• Screen 3: 1-Tap Plug-in & Transparent UPI/Fleet Checkout Screen (Anti-dark pattern guarantee, itemized ₹323 billing, 1-tap UPI, Card, and Fleet Account billing).")
    doc.add_paragraph("• Screen 4: Live Charging Status & Digital Receipt (Serene circular gauge, 43°C heat-adjusted advisory, real-time energy/cost metrics, 1-tap stop & digital receipt).")

    doc.add_heading("4. Course Frameworks & Theoretical Grounding (HSB ED2112)", level=1)
    doc.add_paragraph("• Dieter Rams: Less, but better (Weniger, aber besser); Honest design eliminating forced wallets/subscriptions; Understandable design without jargon.")
    doc.add_paragraph("• User Psychology: Principle of Least Effort (Efficiency = Reward/Effort); Mental Models for traffic and range anxiety; Cognitive biases & emotional contagion.")
    doc.add_paragraph("• Information Architecture: Extraneous load elimination; Chunking into 4 linear screens; Progressive disclosure; Recognition over recall.")
    doc.add_paragraph("• Visual Order: Gestalt laws of Figure/Ground, Proximity, Similarity, and Continuity.")
    doc.add_paragraph("• Usability Audits: Jakob Nielsen's 10 Heuristics (Visibility of system status, Error prevention, Match to real world).")
    doc.add_paragraph("• Validation: Google HEART Framework (targeting completion rate surge from 11.9% to ≥ 78%).")

    doc.save(filename)
    print(f"Successfully generated DOCX: {filename}")

if __name__ == "__main__":
    build_pdf("EVPlugin_Jaipur_UI_UX_Report_and_Code.pdf")
    build_docx("EVPlugin_Jaipur_UI_UX_Report.docx")
