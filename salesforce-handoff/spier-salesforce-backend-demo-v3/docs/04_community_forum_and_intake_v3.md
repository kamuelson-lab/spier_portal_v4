# Community Forum & Intake Model v3

## Non-negotiable release-1 behavior
Every community post must also exist in the backend as a `Portal_Submission__c` record.

## Recommended release-1 pattern
- Public or moderated community surface in Experience Cloud
- Backend moderation queue in Salesforce
- Optional future thread/post objects
- Shadow routing record always present

## Required forum filters
- Primary vendor type
- Secondary role
- Care stage applicable? (yes/no)
- Care stage (conditional)
- Optional EHR / product / version
- Optional tool or workflow component

## Moderation controls
- Public display permission
- Anonymity preference
- Moderation status
- De-identification review
- Redirect to private intake when needed
