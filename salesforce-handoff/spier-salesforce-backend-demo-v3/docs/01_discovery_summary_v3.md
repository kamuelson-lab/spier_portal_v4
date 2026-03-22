# SPiER Salesforce Discovery Summary v3

This package translates the current portal plan, technical workbook, and tracker workbooks into a first-build Salesforce architecture.

## Core design decisions
1. **EHR vendor is the umbrella.**
   The only release-1 entity that gets the full 8-stage milestone model is the EHR vendor / product implementation.
2. **All portal inputs land in one shared intake object.**
   Use `Portal_Submission__c` for feedback, help requests, community posts, story submissions, partner interest, training requests, and research interest.
3. **Community is not separate from the backend.**
   Every public or moderated community post should create a backend shadow intake record.
4. **Care stage is conditional, not universal.**
   Ask whether a submission maps to a care stage first. Only require the stage when the answer is yes.
5. **Work within current workbooks.**
   Keep the existing EHR tracker, product map, provider tracker, HIE tracker, and other tabs as source artifacts, but normalize the Salesforce model underneath them.

## Release 1 scope
- EHR milestone governance
- Universal intake + routing
- Community moderation + backend shadowing
- Provider/service request routing
- Partner/research/support intake
- Event / conference / dissemination records
