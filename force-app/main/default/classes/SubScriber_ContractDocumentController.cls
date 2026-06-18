public without sharing class 
    SubScriber_ContractDocumentController {

    @AuraEnabled(cacheable=true)
public static List<Map<String, Object>> 
    getContractDocuments() {
    try {
        User u = [
            SELECT ContactId
            FROM User
            WHERE Id = :UserInfo.getUserId()
            LIMIT 1
        ];

        if (u.ContactId == null) 
            return new List<Map<String,Object>>();

        Contact c = [
            SELECT AccountId
            FROM Contact
            WHERE Id = :u.ContactId
            LIMIT 1
        ];

        if (c.AccountId == null)
            return new List<Map<String,Object>>();

        List<Contract> contracts = [
            SELECT Id, ContractNumber,
                   StartDate, EndDate,
                   Status, Document_URL__c
            FROM Contract
            WHERE AccountId = :c.AccountId
            AND Status = 'Activated'
            ORDER BY StartDate DESC
        ];

        if (contracts.isEmpty()) 
            return new List<Map<String,Object>>();

        List<Map<String, Object>> result = 
            new List<Map<String, Object>>();

        for (Contract con : contracts) {
            Map<String, Object> row = 
                new Map<String, Object>();
            row.put('contractId', con.Id);
            row.put('contractNumber', 
                con.ContractNumber);
            row.put('startDate', 
                String.valueOf(con.StartDate));
            row.put('endDate', 
                String.valueOf(con.EndDate));
            row.put('status', con.Status);
            row.put('documentUrl', 
                con.Document_URL__c);
            row.put('hasDoc', 
                String.isNotBlank(
                    con.Document_URL__c));
            result.add(row);
        }

        return result;

    } catch (Exception e) {
        throw new AuraHandledException(
            e.getMessage());
    }
}}