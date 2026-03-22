# Vendor Type Alignment v3

## Final normalized vendor types
- EHR vendor
- Health IT vendor (non-EHR)
- HIE / exchange partner
- Provider organization
- Research & evaluation partner
- Funder / sponsor / supporter
- Community / advocacy / lived experience
- Implementation / technical services partner
- Professional network / conference / association
- Internal

## Important modeling rules
- Keep **Advisory / Support** as a **request type or service line**, not a vendor type.
- Keep **Conference / association** as a vendor type for relationship/channel management, but model actual appearances as `Event_or_Channel__c`.
- Do not force an EHR reference on every community or lived-experience record.
- Require primary EHR mapping for provider organizations.
