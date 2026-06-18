public without sharing class SubScriber_OpportunityController {
    
    @AuraEnabled(cacheable=true)
    public static List<Map<String, Object>> getOpportunityProducts() {
        Id userId = UserInfo.getUserId();
        User currentUser = [SELECT Contact.AccountId FROM User WHERE Id = :userId LIMIT 1];
        
        if (currentUser.Contact.AccountId == null) {
            return new List<Map<String, Object>>();
        }

        // Requête SOQL validée sur ton modèle de données
        List<OpportunityLineItem> items = [
            SELECT Id, Product2.Name, Quantity, ListPrice 
            FROM OpportunityLineItem 
            WHERE Opportunity.AccountId = :currentUser.Contact.AccountId 
            AND Opportunity.IsClosed = false
        ];

        // Sérialisation sécurisée pour le portail
        List<Map<String, Object>> plainProducts = new List<Map<String, Object>>();
        for (OpportunityLineItem item : items) {
            Map<String, Object> p = new Map<String, Object>();
            p.put('Id', item.Id);
            p.put('Quantity', item.Quantity);
            p.put('ListPrice', item.ListPrice);
            
            Map<String, String> prod2 = new Map<String, String>();
            prod2.put('Name', item.Product2.Name);
            p.put('Product2', prod2);
            
            plainProducts.add(p);
        }
        
        return plainProducts;
    }
}