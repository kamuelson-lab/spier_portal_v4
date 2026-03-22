# Salesforce Object Model v3

## Standard objects
- Account
- Contact
- Optional Person Account pattern for individual lived-experience contributors

## Custom helper objects
- EHR_Product_Map__c
- Ecosystem_Relationship__c
- Event_or_Channel__c

## EHR milestone objects
- SPiER_Implementation__c
- Stage_Instance__c
- Requirement_Status__c
- Tool_Selection__c
- Evidence_Artifact__c
- Check_In__c
- Blocker__c
- UAT_Result__c

## Shared intake objects
- Portal_Submission__c
- Optional Community_Thread__c
- Optional Community_Post__c

## Design rule
Prefer a **single shared intake** for MVP instead of creating a separate custom object for every vendor type.
