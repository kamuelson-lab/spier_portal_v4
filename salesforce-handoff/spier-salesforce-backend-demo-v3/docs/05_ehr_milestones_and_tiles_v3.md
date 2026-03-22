# EHR Milestones & Stage Tiles v3

The EHR model should keep the 8 SPiER stages:
1. Screen
2. Assess
3. Formulate
4. Plan
5. Transition
6. Follow-Up
7. Monitor
8. Report & exchange

Use one `Stage_Instance__c` record per stage under each `SPiER_Implementation__c`.

## What each stage card needs
- SSC range
- milestone text
- status
- percent complete
- selected tools / build pattern
- evidence status
- UAT status
- blocker count
- next action + owner + due date

See:
- `data/ehr_stage_tiles_v3.csv`
- `data/ehr_mds_crosswalk_v3.csv`
- `data/technical_workbook_minimum_dataset_v1_1.csv`
