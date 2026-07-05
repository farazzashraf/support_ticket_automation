# Database Schema (Airtable)

## Base: `Support Tickets`

### Table: `Tickets`

| Field | Airtable Type | Notes |
|-------|---------------|-------|
| Ticket ID | Single line text | e.g. `TKT-1751558400000` (generated in Code node) |
| Customer Name | Single line text | |
| Company | Single line text | |
| Sender Email | Email | Validated via regex before write |
| Email Subject | Single line text | |
| Email Body | Long text | Original message |
| Issue Summary | Long text | AI-generated |
| Category | Single select | `Technical Support`, `Billing`, `Sales Inquiry`, `Feature Request`, `Bug Report`, `Account Access`, `Refund Request`, `General Inquiry` |
| Priority | Single select | `Critical`, `High`, `Medium`, `Low` |
| Sentiment | Single select | `Positive`, `Neutral`, `Negative` |
| Product | Single line text | Related product/service |
| Suggested Department | Single line text | AI recommendation |
| Tags | Long text | Comma-separated, deduped (or use Multiple Select) |
| Confidence Score | Number (decimal) | 0–1 |
| Assigned Team | Single select | `Technical Support`, `Finance`, `Sales`, `Customer Success`, `Product Team` |
| Status | Single select | `Open` (default), `In Progress`, `Waiting for Customer`, `Resolved`, `Closed` |
| Internal Notes | Long text | Agent comments + priority justification |
| Attachments | Attachment | Original attachments |
| Received At | Date (incl. time) | Email timestamp |
| Last Updated | Last modified time | Airtable auto-field (audit trail) |

> Create all single-select options up front so Airtable does not reject
> values coming from the workflow.

### Table: `Audit Log` (lifecycle trail)

| Field | Airtable Type | Notes |
|-------|---------------|-------|
| Ticket | Link to `Tickets` | |
| Action | Single line text | e.g. "Status changed" |
| Old Value | Single line text | |
| New Value | Single line text | |
| Changed By | Single line text | Agent name |
| Timestamp | Created time | |

Populate via a second small n8n workflow using an **Airtable Trigger**
(record updated) → **Airtable Create** into `Audit Log`, or rely on
`Last Updated` for a lightweight trail.
