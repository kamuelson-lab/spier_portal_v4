# SPiER Portal V4 Update Notes

## What changed in V4
- Updated the public vendor / partner type model to the final release-1 list.
- Added explicit community forum routing logic.
- Made care stage conditional instead of universal.
- Added EHR / product / version capture wherever applicable.
- Added a Salesforce builder handoff page and bundled the spreadsheet, Word handoff, and backend package.

## Key builder assumptions
- EHR vendors use the 8-stage milestone model.
- Non-EHR records use shared intake + routing with optional EHR rollup.
- Community posts always create backend routing records.

## Bundled files
- `salesforce-builder-handoff.html`
- `salesforce-handoff/SPiER_Salesforce_Discovery_Pack_v2.xlsx`
- `salesforce-handoff/SPiER_Salesforce_Architect_Handoff_v2.docx`
- `salesforce-handoff/spier-salesforce-backend-demo-v3.zip`
