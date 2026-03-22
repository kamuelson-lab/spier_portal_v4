# Salesforce Page Layout & Builder Spec v3

## 1) Account record pages by vendor type
Use **Account record types** for:
- EHR Vendor
- Health IT Vendor
- HIE / Exchange Partner
- Provider Organization
- Research & Evaluation
- Funder / Supporter
- Implementation Partner
- Professional Network / Conference
- Internal

### Shared account sections
- Core identity
- Vendor type + domain
- Primary EHR mapping
- Settings served / geography
- Engagement owner + status
- Public display permission
- Related contacts
- Related portal submissions
- Related events / channels
- Related ecosystem relationships

### EHR Vendor page only
Add:
- Related EHR product map records
- Related SPiER implementations
- 8 stage cards summary
- Open blockers
- Latest check-in
- Public-safe partner/resource section

## 2) SPiER Implementation console
Primary console for the EHR milestone program.
Sections:
- Implementation header
- Setting profile + implementation channel
- Stage summary rail (8 cards)
- Blockers
- Evidence artifacts
- UAT results
- Check-in history

## 3) Portal Submission console
This is the shared intake work queue for release 1.
Suggested list views:
- New community posts
- Tool feedback by vendor type
- Provider help / training requests
- EHR gap / implementation issues
- Lived-experience submissions awaiting review
- Research / partner interest
- Sponsorship / support interest

Suggested detail sections:
- Submission identity + routing
- Vendor type / role / contact
- EHR mapping
- Care stage logic
- Moderation / display permission
- Narrative fields
- Related account / contact / implementation
- Follow-up task / owner

## 4) Community moderation console
If the full forum is enabled:
- Pending moderation queue
- De-identification checklist
- Public display status
- Shadow Portal_Submission link
- Related thread / post history

If the full forum is NOT enabled:
- Use Portal_Submission only with moderated publication workflow.

## 5) Experience Cloud / portal forms
Release 1 public forms should all map into Portal_Submission__c.
Use dynamic visibility:
- Show care stage only when care stage applicable = yes
- Require EHR mapping for provider organization and most workflow/product submissions
- Keep EHR optional for lived-experience individual submissions
- Show publication / anonymity fields only when community/story path is chosen
