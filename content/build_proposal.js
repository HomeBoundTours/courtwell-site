"use strict";
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, WidthType, BorderStyle, ShadingType,
  VerticalAlign, PageOrientation, Header, Footer, Tab,
  UnderlineType, PageNumber, NumberFormat,
} = require("docx");
const fs = require("fs");
const path = require("path");

// ─── Brand colours ───────────────────────────────────────────────────────────
const GREEN      = "166534"; // dark green  (hex, no #)
const GREEN_LIGHT= "DCFCE7"; // pale green fill
const SLATE      = "1E293B"; // near-black text
const GRAY       = "64748B"; // muted text
const BORDER_CLR = "CBD5E1"; // table borders
const WHITE      = "FFFFFF";

// ─── Helpers ─────────────────────────────────────────────────────────────────
function spacer(pts = 120) {
  return new Paragraph({ spacing: { before: pts, after: 0 } });
}

function hr() {
  return new Paragraph({
    border: { bottom: { color: BORDER_CLR, style: BorderStyle.SINGLE, size: 6 } },
    spacing: { before: 60, after: 60 },
  });
}

function heading1(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 28, color: GREEN, font: "Calibri" })],
    spacing: { before: 280, after: 100 },
  });
}

function heading2(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 22, color: SLATE, font: "Calibri" })],
    spacing: { before: 200, after: 80 },
  });
}

function body(text, opts = {}) {
  return new Paragraph({
    children: [new TextRun({
      text,
      size: 20,
      color: opts.muted ? GRAY : SLATE,
      bold: opts.bold || false,
      italics: opts.italic || false,
      font: "Calibri",
    })],
    spacing: { before: opts.before || 40, after: opts.after || 40 },
    alignment: opts.align || AlignmentType.LEFT,
  });
}

function bullet(text) {
  return new Paragraph({
    children: [new TextRun({ text: `•  ${text}`, size: 20, color: SLATE, font: "Calibri" })],
    spacing: { before: 40, after: 40 },
    indent: { left: 360 },
  });
}

function cell(text, opts = {}) {
  return new TableCell({
    children: [new Paragraph({
      children: [new TextRun({
        text,
        size: opts.size || 19,
        bold: opts.bold || false,
        color: opts.color || SLATE,
        font: "Calibri",
      })],
      alignment: opts.align || AlignmentType.LEFT,
    })],
    shading: opts.fill ? { type: ShadingType.CLEAR, color: "auto", fill: opts.fill } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    columnSpan: opts.span || 1,
  });
}

function borderSet(color = BORDER_CLR) {
  const side = { style: BorderStyle.SINGLE, size: 4, color };
  return { top: side, bottom: side, left: side, right: side };
}

// ─── Header band (company) ────────────────────────────────────────────────────
function makeHeaderBand() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
      insideH: { style: BorderStyle.NONE }, insideV: { style: BorderStyle.NONE },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            children: [
              new Paragraph({
                children: [new TextRun({ text: "PRESTIGE BACKYARD", bold: true, size: 36, color: WHITE, font: "Calibri" })],
                spacing: { before: 80, after: 20 },
              }),
              new Paragraph({
                children: [new TextRun({ text: "Premium Sports Court Installation  •  Phoenix Metro, AZ", size: 18, color: "A7F3D0", font: "Calibri" })],
                spacing: { before: 0, after: 80 },
              }),
            ],
            shading: { type: ShadingType.CLEAR, color: "auto", fill: GREEN },
            margins: { top: 160, bottom: 160, left: 480, right: 240 },
          }),
          new TableCell({
            children: [
              new Paragraph({ children: [new TextRun({ text: "(602) 555-0000", size: 19, color: WHITE, font: "Calibri", bold: true })], alignment: AlignmentType.RIGHT }),
              new Paragraph({ children: [new TextRun({ text: "info@prestigebackyard.com", size: 18, color: "A7F3D0", font: "Calibri" })], alignment: AlignmentType.RIGHT }),
              new Paragraph({ children: [new TextRun({ text: "prestigebackyard.com", size: 18, color: "A7F3D0", font: "Calibri" })], alignment: AlignmentType.RIGHT }),
            ],
            shading: { type: ShadingType.CLEAR, color: "auto", fill: GREEN },
            margins: { top: 160, bottom: 160, left: 240, right: 480 },
            verticalAlign: VerticalAlign.CENTER,
          }),
        ],
      }),
    ],
  });
}

// ─── Client + proposal info table ────────────────────────────────────────────
function makeInfoTable() {
  const row = (label, value) =>
    new TableRow({
      children: [
        cell(label, { bold: true, fill: GREEN_LIGHT, size: 18 }),
        cell(value,  { size: 18 }),
      ],
    });

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: borderSet(),
    rows: [
      new TableRow({
        children: [
          cell("CLIENT INFORMATION", { bold: true, fill: GREEN, color: WHITE, span: 1, size: 19 }),
          cell("PROPOSAL DETAILS",   { bold: true, fill: GREEN, color: WHITE, span: 1, size: 19 }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            children: [
              new Paragraph({ children: [new TextRun({ text: "Name:   ", bold: true, size: 18, font: "Calibri", color: GRAY }), new TextRun({ text: "{{CLIENT_NAME}}", size: 18, font: "Calibri", color: SLATE })], spacing: { before: 60, after: 30 } }),
              new Paragraph({ children: [new TextRun({ text: "Address: ", bold: true, size: 18, font: "Calibri", color: GRAY }), new TextRun({ text: "{{CLIENT_ADDRESS}}", size: 18, font: "Calibri", color: SLATE })], spacing: { before: 30, after: 30 } }),
              new Paragraph({ children: [new TextRun({ text: "Phone:  ", bold: true, size: 18, font: "Calibri", color: GRAY }), new TextRun({ text: "{{CLIENT_PHONE}}", size: 18, font: "Calibri", color: SLATE })], spacing: { before: 30, after: 30 } }),
              new Paragraph({ children: [new TextRun({ text: "Email:   ", bold: true, size: 18, font: "Calibri", color: GRAY }), new TextRun({ text: "{{CLIENT_EMAIL}}", size: 18, font: "Calibri", color: SLATE })], spacing: { before: 30, after: 60 } }),
            ],
            margins: { top: 60, bottom: 60, left: 120, right: 120 },
            verticalAlign: VerticalAlign.CENTER,
          }),
          new TableCell({
            children: [
              new Paragraph({ children: [new TextRun({ text: "Proposal #: ", bold: true, size: 18, font: "Calibri", color: GRAY }), new TextRun({ text: "{{PROPOSAL_NUMBER}}", size: 18, font: "Calibri", color: SLATE })], spacing: { before: 60, after: 30 } }),
              new Paragraph({ children: [new TextRun({ text: "Date:         ", bold: true, size: 18, font: "Calibri", color: GRAY }), new TextRun({ text: "{{DATE}}", size: 18, font: "Calibri", color: SLATE })], spacing: { before: 30, after: 30 } }),
              new Paragraph({ children: [new TextRun({ text: "Valid Until: ", bold: true, size: 18, font: "Calibri", color: GRAY }), new TextRun({ text: "{{EXPIRY_DATE}}", size: 18, font: "Calibri", color: SLATE })], spacing: { before: 30, after: 30 } }),
              new Paragraph({ children: [new TextRun({ text: "Site Visit:   ", bold: true, size: 18, font: "Calibri", color: GRAY }), new TextRun({ text: "{{SITE_VISIT_DATE}}", size: 18, font: "Calibri", color: SLATE })], spacing: { before: 30, after: 60 } }),
            ],
            margins: { top: 60, bottom: 60, left: 120, right: 120 },
            verticalAlign: VerticalAlign.CENTER,
          }),
        ],
      }),
    ],
  });
}

// ─── Court specification table ────────────────────────────────────────────────
function makeSpecTable() {
  const specRow = (label, value) =>
    new TableRow({
      children: [
        cell(label, { bold: true, fill: GREEN_LIGHT, size: 18 }),
        cell(value, { size: 18 }),
        cell("",    { size: 18 }),
        cell("",    { size: 18 }),
      ],
    });

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    columnWidths: [2268, 2268, 2268, 2268],
    borders: borderSet(),
    rows: [
      new TableRow({
        children: [
          cell("COURT SPECIFICATIONS", { bold: true, fill: GREEN, color: WHITE, size: 19, span: 4 }),
        ],
      }),
      new TableRow({
        children: [
          cell("Court Type",    { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{COURT_TYPE}}", { size: 18 }),
          cell("Quantity",      { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{COURT_QTY}}", { size: 18 }),
        ],
      }),
      new TableRow({
        children: [
          cell("Dimensions",       { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{DIMENSIONS}}",   { size: 18 }),
          cell("Total Sq Ft",      { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{TOTAL_SQFT}}",   { size: 18 }),
        ],
      }),
      new TableRow({
        children: [
          cell("Surface Material",  { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{SURFACE_TYPE}}", { size: 18 }),
          cell("Surface Color",    { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{SURFACE_COLOR}}", { size: 18 }),
        ],
      }),
      new TableRow({
        children: [
          cell("Line Colors",      { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{LINE_COLORS}}", { size: 18 }),
          cell("Base Type",        { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{BASE_TYPE}}",   { size: 18 }),
        ],
      }),
      new TableRow({
        children: [
          cell("Fencing",          { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{FENCING}}",     { size: 18 }),
          cell("Lighting",         { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{LIGHTING}}",    { size: 18 }),
        ],
      }),
      new TableRow({
        children: [
          cell("Net / Posts",      { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{NET_POSTS}}",   { size: 18 }),
          cell("Add-ons",          { bold: true, fill: GREEN_LIGHT, size: 18 }),
          cell("{{ADDONS}}",      { size: 18 }),
        ],
      }),
    ],
  });
}

// ─── Scope of work ────────────────────────────────────────────────────────────
function makeScopeSection() {
  return [
    heading1("SCOPE OF WORK"),
    hr(),
    heading2("1. Site Preparation"),
    bullet("Grade and excavate the project area to required depth"),
    bullet("Remove and haul away all spoil material"),
    bullet("Establish correct drainage slope (minimum 1% fall)"),
    bullet("Compact sub-base to 95% Proctor density"),
    spacer(60),
    heading2("2. Base Construction"),
    bullet("Install compacted Class II road base ({{BASE_DEPTH}} depth)"),
    bullet("Compact and proof-roll entire base surface"),
    bullet("Verify level and grade prior to concrete pour"),
    spacer(60),
    heading2("3. Concrete Slab"),
    bullet("Pour {{CONCRETE_THICKNESS}} reinforced concrete slab"),
    bullet("Control joints saw-cut per ACI 332 spacing requirements"),
    bullet("Broom finish and cure per manufacturer specification"),
    bullet("Allow minimum 28-day cure before surface application"),
    spacer(60),
    heading2("4. Sport Court Surface"),
    bullet("Apply SportMaster ColorPlus acrylic resurfacer base coats (2)"),
    bullet("Apply {{SURFACE_COLOR}} color coat (2 finish coats)"),
    bullet("Apply {{KEY_COLOR}} key/kitchen area accent coat"),
    bullet("All coats applied with commercial squeegee and roller"),
    spacer(60),
    heading2("5. Line Marking"),
    bullet("Measure and snap all court lines to regulation dimensions"),
    bullet("Apply {{LINE_COLORS}} regulation lines — {{LINE_WIDTH}} wide"),
    bullet("Sports included: {{SPORTS_LINES}}"),
    spacer(60),
    heading2("6. Accessories & Finishing"),
    bullet("{{FENCING_DETAIL}}"),
    bullet("{{LIGHTING_DETAIL}}"),
    bullet("{{NET_DETAIL}}"),
    bullet("Final clean-up and site inspection with owner"),
    bullet("Provide written warranty documentation"),
  ];
}

// ─── Timeline table ───────────────────────────────────────────────────────────
function makeTimelineTable() {
  const phases = [
    ["1", "Contract & Permitting",     "Days 1–3",   "Signed contract, permit submittal, material order"],
    ["2", "Site Preparation",          "Days 4–5",   "Excavation, grading, drainage, sub-base compaction"],
    ["3", "Concrete Slab Pour",        "Day 6",      "Full slab pour, screed, broom finish, cure compound"],
    ["4", "Concrete Cure Period",      "Days 7–10",  "28-day cure — minimum 4 days before surface coats"],
    ["5", "Surface Coating",           "Days 10–11", "Base coats + finish color coats (weather dependent)"],
    ["6", "Line Striping",             "Day 12",     "Regulation line layout, masking, striping, inspection"],
    ["7", "Accessories & Clean-up",    "Day 12–13",  "Fencing, nets, lights, final walk-through"],
    ["8", "Project Completion",        "Day {{TOTAL_DAYS}}", "Owner acceptance, warranty paperwork, final invoice"],
  ];

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: borderSet(),
    rows: [
      new TableRow({
        children: [
          cell("#",         { bold: true, fill: GREEN, color: WHITE, size: 18 }),
          cell("Phase",     { bold: true, fill: GREEN, color: WHITE, size: 18 }),
          cell("Timeline",  { bold: true, fill: GREEN, color: WHITE, size: 18 }),
          cell("Description", { bold: true, fill: GREEN, color: WHITE, size: 18 }),
        ],
      }),
      ...phases.map(([num, phase, time, desc], i) =>
        new TableRow({
          children: [
            cell(num,   { fill: i % 2 === 0 ? WHITE : "F8FAF9", bold: true, size: 18, align: AlignmentType.CENTER }),
            cell(phase, { fill: i % 2 === 0 ? WHITE : "F8FAF9", bold: true, size: 18 }),
            cell(time,  { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18, color: GREEN }),
            cell(desc,  { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18, color: GRAY }),
          ],
        })
      ),
    ],
  });
}

// ─── Pricing table ────────────────────────────────────────────────────────────
function makePricingTable() {
  const lineItems = [
    ["Site Preparation & Excavation",  "1",   "lot",  "${{PRICE_SITE_PREP}}",   "${{PRICE_SITE_PREP}}"],
    ["Base Construction (Road Base)",  "1",   "lot",  "${{PRICE_BASE}}",         "${{PRICE_BASE}}"],
    ["Concrete Slab ({{THICKNESS}})",  "{{SQFT}}", "sq ft", "${{UNIT_CONC}}", "${{PRICE_CONC}}"],
    ["SportMaster Surface System",     "{{SQFT}}", "sq ft", "${{UNIT_SURF}}", "${{PRICE_SURF}}"],
    ["Color Coat (2 coats)",           "{{SQFT}}", "sq ft", "${{UNIT_CLR}}",  "${{PRICE_CLR}}"],
    ["Line Marking (all sports)",      "1",   "lot",  "${{PRICE_LINES}}",       "${{PRICE_LINES}}"],
    ["Chain-Link Fencing",             "{{LF_FENCE}}", "lin ft", "${{UNIT_FENCE}}", "${{PRICE_FENCE}}"],
    ["LED Sport Lighting",             "{{QTY_LIGHTS}}", "fixtures", "${{UNIT_LIGHT}}", "${{PRICE_LIGHT}}"],
    ["Net Posts & Hardware",           "1",   "set",  "${{PRICE_NETS}}",         "${{PRICE_NETS}}"],
    ["Permits & Inspections",          "1",   "lot",  "${{PRICE_PERMITS}}",     "${{PRICE_PERMITS}}"],
  ];

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: borderSet(),
    rows: [
      new TableRow({
        children: [
          cell("Description",  { bold: true, fill: GREEN, color: WHITE, size: 18 }),
          cell("Qty",          { bold: true, fill: GREEN, color: WHITE, size: 18, align: AlignmentType.CENTER }),
          cell("Unit",         { bold: true, fill: GREEN, color: WHITE, size: 18, align: AlignmentType.CENTER }),
          cell("Unit Price",   { bold: true, fill: GREEN, color: WHITE, size: 18, align: AlignmentType.RIGHT }),
          cell("Total",        { bold: true, fill: GREEN, color: WHITE, size: 18, align: AlignmentType.RIGHT }),
        ],
      }),
      ...lineItems.map(([desc, qty, unit, unitP, total], i) =>
        new TableRow({
          children: [
            cell(desc,  { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18 }),
            cell(qty,   { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18, align: AlignmentType.CENTER }),
            cell(unit,  { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18, align: AlignmentType.CENTER }),
            cell(unitP, { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18, align: AlignmentType.RIGHT }),
            cell(total, { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18, align: AlignmentType.RIGHT }),
          ],
        })
      ),
      // Subtotal, discount, tax, total
      new TableRow({
        children: [
          cell("",           { fill: "F1F5F9", span: 1 }),
          cell("",           { fill: "F1F5F9" }),
          cell("",           { fill: "F1F5F9" }),
          cell("Subtotal",   { bold: true, fill: "F1F5F9", size: 18, align: AlignmentType.RIGHT }),
          cell("${{SUBTOTAL}}", { bold: true, fill: "F1F5F9", size: 18, align: AlignmentType.RIGHT }),
        ],
      }),
      new TableRow({
        children: [
          cell("", { fill: WHITE }),
          cell("", { fill: WHITE }),
          cell("", { fill: WHITE }),
          cell("Discount / Promo", { bold: false, fill: WHITE, size: 18, align: AlignmentType.RIGHT, color: GRAY }),
          cell("-${{DISCOUNT}}",   { bold: false, fill: WHITE, size: 18, align: AlignmentType.RIGHT, color: GRAY }),
        ],
      }),
      new TableRow({
        children: [
          cell("", { fill: GREEN_LIGHT }),
          cell("", { fill: GREEN_LIGHT }),
          cell("", { fill: GREEN_LIGHT }),
          cell("TOTAL INVESTMENT", { bold: true, fill: GREEN_LIGHT, size: 20, align: AlignmentType.RIGHT, color: GREEN }),
          cell("${{GRAND_TOTAL}}",  { bold: true, fill: GREEN_LIGHT, size: 20, align: AlignmentType.RIGHT, color: GREEN }),
        ],
      }),
    ],
  });
}

// ─── Payment terms table ──────────────────────────────────────────────────────
function makePaymentTable() {
  const terms = [
    ["Deposit (due at signing)",          "25%", "${{DEPOSIT_AMT}}"],
    ["Progress payment (slab complete)",  "50%", "${{PROGRESS_AMT}}"],
    ["Final payment (project completion)","25%", "${{FINAL_AMT}}"],
  ];
  return new Table({
    width: { size: 60, type: WidthType.PERCENTAGE },
    borders: borderSet(),
    rows: [
      new TableRow({ children: [cell("Milestone", { bold: true, fill: GREEN, color: WHITE, size: 18 }), cell("%", { bold: true, fill: GREEN, color: WHITE, size: 18, align: AlignmentType.CENTER }), cell("Amount", { bold: true, fill: GREEN, color: WHITE, size: 18, align: AlignmentType.RIGHT })] }),
      ...terms.map(([milestone, pct, amt], i) =>
        new TableRow({ children: [cell(milestone, { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18 }), cell(pct, { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18, align: AlignmentType.CENTER }), cell(amt, { fill: i % 2 === 0 ? WHITE : "F8FAF9", size: 18, align: AlignmentType.RIGHT })] })
      ),
    ],
  });
}

// ─── Signature table ──────────────────────────────────────────────────────────
function makeSignatureTable() {
  const sigLine = (label) =>
    new Paragraph({
      children: [
        new TextRun({ text: label, size: 16, color: GRAY, font: "Calibri" }),
        new TextRun({ text: "_".repeat(52), size: 16, color: BORDER_CLR, font: "Calibri" }),
      ],
      spacing: { before: 160, after: 80 },
    });

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }, insideH: { style: BorderStyle.NONE }, insideV: { style: BorderStyle.NONE } },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            children: [
              new Paragraph({ children: [new TextRun({ text: "CLIENT ACCEPTANCE", bold: true, size: 18, color: SLATE, font: "Calibri" })], spacing: { before: 0, after: 40 } }),
              sigLine("Client Signature:  "),
              sigLine("Printed Name:       "),
              sigLine("Date:                       "),
            ],
            margins: { right: 480 },
          }),
          new TableCell({
            children: [
              new Paragraph({ children: [new TextRun({ text: "PRESTIGE BACKYARD", bold: true, size: 18, color: GREEN, font: "Calibri" })], spacing: { before: 0, after: 40 } }),
              sigLine("Authorized Signature:  "),
              sigLine("Printed Name:               "),
              sigLine("Date:                               "),
            ],
            margins: { left: 480 },
          }),
        ],
      }),
    ],
  });
}

// ─── Document assembly ────────────────────────────────────────────────────────
async function build() {
  const doc = new Document({
    creator: "Prestige Backyard",
    title: "Sports Court Installation Proposal",
    description: "Professional proposal template for Prestige Backyard sport court installations",
    styles: {
      default: {
        document: {
          run: { font: "Calibri", size: 20, color: SLATE },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, bottom: 720, left: 900, right: 900 },
          },
        },
        children: [
          // ── Cover header ──────────────────────────────────────────────────
          makeHeaderBand(),
          spacer(200),

          // ── Proposal title ────────────────────────────────────────────────
          new Paragraph({
            children: [new TextRun({ text: "SPORTS COURT INSTALLATION PROPOSAL", bold: true, size: 32, color: SLATE, font: "Calibri" })],
            alignment: AlignmentType.CENTER,
            spacing: { before: 0, after: 80 },
          }),
          new Paragraph({
            children: [new TextRun({ text: "Prepared exclusively for {{CLIENT_NAME}}", size: 20, color: GRAY, font: "Calibri", italics: true })],
            alignment: AlignmentType.CENTER,
            spacing: { before: 0, after: 240 },
          }),

          // ── Client / proposal info ────────────────────────────────────────
          makeInfoTable(),
          spacer(280),

          // ── Project overview ──────────────────────────────────────────────
          heading1("PROJECT OVERVIEW"),
          hr(),
          body("Thank you for choosing Prestige Backyard. Based on our site visit on {{SITE_VISIT_DATE}}, we are pleased to present this proposal for the installation of {{COURT_QTY}} {{COURT_TYPE}} at {{PROPERTY_ADDRESS}}."),
          spacer(60),
          body("This proposal covers all labour, materials, equipment, permits, and finishing required to deliver a completed, regulation-quality sport court — guaranteed within {{TOTAL_DAYS}} business days of contract execution."),
          spacer(240),

          // ── Specifications ────────────────────────────────────────────────
          heading1("COURT SPECIFICATIONS"),
          hr(),
          makeSpecTable(),
          spacer(240),

          // ── Scope of work ─────────────────────────────────────────────────
          ...makeScopeSection(),
          spacer(240),

          // ── Project timeline ──────────────────────────────────────────────
          heading1("PROJECT TIMELINE"),
          hr(),
          body("Estimated project completion: {{TOTAL_DAYS}} business days from contract signing (weather permitting).", { bold: true }),
          spacer(80),
          makeTimelineTable(),
          spacer(240),

          // ── Pricing / investment ──────────────────────────────────────────
          heading1("INVESTMENT SUMMARY"),
          hr(),
          body("All pricing is inclusive of labour, materials, equipment, haul-away, and applicable permits. Pricing valid for 30 days from proposal date."),
          spacer(80),
          makePricingTable(),
          spacer(240),

          // ── Payment terms ─────────────────────────────────────────────────
          heading1("PAYMENT TERMS"),
          hr(),
          makePaymentTable(),
          spacer(80),
          body("Accepted payment methods: Check, ACH bank transfer, Zelle. Credit card accepted with 3% processing fee.", { muted: true }),
          spacer(240),

          // ── Warranty ─────────────────────────────────────────────────────
          heading1("WARRANTY"),
          hr(),
          bullet("5-year warranty on SportMaster acrylic surface against cracking, peeling, or delamination under normal use"),
          bullet("1-year warranty on all workmanship — fencing, lighting, netting, and accessories"),
          bullet("Manufacturer warranty on all equipment (nets, posts, lights) per OEM terms"),
          bullet("Warranty void if court is used for purposes other than stated, or if owner-supplied chemicals are applied"),
          spacer(240),

          // ── Terms & conditions ────────────────────────────────────────────
          heading1("TERMS & CONDITIONS"),
          hr(),
          bullet("This proposal is valid for 30 days from the date of issue."),
          bullet("Work schedule is subject to weather conditions. Acrylic surfaces cannot be applied below 50°F or on wet surfaces."),
          bullet("Owner is responsible for locating and marking all underground utilities before excavation begins (AZ 811 required)."),
          bullet("Owner is responsible for clearing the project area of all furniture, equipment, and obstructions prior to start date."),
          bullet("Any unforeseen subsurface conditions (rock, tree roots, irrigation lines) may require a change order."),
          bullet("Prestige Backyard is fully licensed (ROC #{{LICENSE_NUMBER}}) and insured in the State of Arizona."),
          bullet("Any changes to scope after contract signing will be documented via written change order signed by both parties."),
          spacer(240),

          // ── Signature ─────────────────────────────────────────────────────
          heading1("ACCEPTANCE"),
          hr(),
          body("By signing below, the client agrees to all terms and conditions stated in this proposal and authorizes Prestige Backyard to proceed with the described work upon receipt of the deposit."),
          spacer(160),
          makeSignatureTable(),
          spacer(320),

          // ── Footer note ───────────────────────────────────────────────────
          new Paragraph({
            children: [new TextRun({ text: "Prestige Backyard  •  (602) 555-0000  •  info@prestigebackyard.com  •  prestigebackyard.com  •  ROC #{{LICENSE_NUMBER}}", size: 16, color: GRAY, font: "Calibri" })],
            alignment: AlignmentType.CENTER,
            border: { top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_CLR } },
            spacing: { before: 80, after: 0 },
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const outPath = path.join(__dirname, "..", "site-surveys", "Prestige-Court-Proposal-Template.docx");
  fs.writeFileSync(outPath, buffer);
  console.log("DOCX written: " + outPath);
}

build().catch((err) => { console.error(err); process.exit(1); });
