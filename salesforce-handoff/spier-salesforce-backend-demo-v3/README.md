# SPiER Salesforce Backend Demo v3

This package is the builder-ready handoff for the first Salesforce implementation pass.

## What is inside
- `salesforce/schema_blueprint_v3.yaml` — object model and automation blueprint
- `salesforce/field_dictionary_v3.csv` — key fields for MVP
- `salesforce/flow_inventory_v3.csv` — recommended flows/automation
- `salesforce/page_layout_spec_v3.md` — page layout and Experience Cloud notes
- `docs/` — discovery summary, object model, vendor-type alignment, community forum model, stage tile guidance, workbook crosswalk, open questions
- `data/` — vendor type catalog, field requirements, routing tables, question bank, stage tiles, minimum dataset crosswalk
- `handoff/` — the spreadsheet and Word document version of the same plan

## The design in one sentence
Use **EHR milestones for EHR vendors**, and use **one shared intake/routing model for everyone else**, while still mapping non-EHR records back to the umbrella EHR when that relationship exists.

## First-build recommendations
1. Build Account record types first.
2. Build `Portal_Submission__c` second.
3. Build EHR milestone objects third.
4. Build moderation/routing flows fourth.
5. Build Experience Cloud forms and community surfaces last.
