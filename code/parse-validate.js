// n8n Code node — Parse & Validate (Step 5) + configurable routing (Step 7)
// Input: Gemini Analysis node output. Reads metadata from 'Extract Metadata' node.

const raw = $input.first().json.candidates?.[0]?.content?.parts?.[0]?.text || "";

let ai;
try {
  ai = JSON.parse(raw.replace(/```json|```/g, "").trim());
} catch (e) {
  ai = { _malformed: true, _raw: raw };
}

const safe = (v, d) => (v === undefined || v === null || v === "" ? d : v);
const meta = $('Extract Metadata').first().json;

// Normalize + dedupe tags
const tags = Array.isArray(ai.tags)
  ? [...new Set(ai.tags.map(t => String(t).toLowerCase().trim()))]
  : [];

// Validate sender email
const email = meta.senderEmail || "";
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// CONFIGURABLE category -> team mapping (edit here to rewire routing)
const TEAM_MAP = {
  "Technical Support": "Technical Support",
  "Bug Report": "Technical Support",
  "Billing": "Finance",
  "Refund Request": "Finance",
  "Sales Inquiry": "Sales",
  "Feature Request": "Product Team",
  "Account Access": "Customer Success",
  "General Inquiry": "Customer Success"
};

const category = safe(ai.category, "General Inquiry");

return [{
  json: {
    ticketId: "TKT-" + Date.now(),
    customerName: safe(ai.customer_name, meta.senderName),
    company: safe(ai.company, ""),
    issueSummary: safe(ai.issue_summary, "No summary"),
    detailedDescription: safe(ai.detailed_description, meta.body),
    category,
    priority: safe(ai.priority, "Medium"),
    priorityJustification: safe(ai.priority_justification, ""),
    sentiment: safe(ai.sentiment, "Neutral"),
    product: safe(ai.product, ""),
    suggestedDepartment: safe(ai.suggested_department, ""),
    tags: tags.join(", "),
    confidence: Number(safe(ai.confidence_score, 0)),
    assignedTeam: TEAM_MAP[category] || "Customer Success",
    subject: meta.subject,
    body: meta.body,
    receivedAt: meta.receivedAt,
    senderEmail: validEmail ? email : "",
    emailValid: validEmail,
    malformed: ai._malformed === true
  }
}];
