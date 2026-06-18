public with sharing class SubScriber_CatalogueController {
    
    @AuraEnabled(cacheable=true)
    public static String getCurrentPlanProductCode() {
        try {
            Id userId = UserInfo.getUserId();
            User u = [SELECT Contact.AccountId FROM User WHERE Id = :userId LIMIT 1];
            
            if (u.Contact == null || u.Contact.AccountId == null) {
                return null;
            }
            
            List<Asset> activeAssets = [
                SELECT Product2.ProductCode 
                FROM Asset 
                WHERE AccountId = :u.Contact.AccountId 
                AND Status = 'Active' 
                LIMIT 1
            ];
            
            if (!activeAssets.isEmpty()) {
                return activeAssets[0].Product2.ProductCode;
            }
            return null;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    /**
     * Nouvelle Méthode : Récupère les options du Bundle sans relation complexe
     */
    @AuraEnabled(cacheable=true)
    public static List<Map<String, Object>> getBundleOptions(String planName) {
        try {
            List<Map<String, Object>> optionList = new List<Map<String, Object>>();
            
            if (planName == 'SaaS Basic') {
                optionList.add(createOptionMap('o1', 'Support Standard (Email)', true));
                optionList.add(createOptionMap('o2', '10 Go Espace Stockage', false));
            } else if (planName == 'SaaS Pro') {
                optionList.add(createOptionMap('o3', 'Support Prioritaire 24/7', true));
                optionList.add(createOptionMap('o4', '100 Go Espace Stockage', true));
                optionList.add(createOptionMap('o5', 'Accès API Complet', false));
            } else if (planName == 'SaaS Enterprise') {
                optionList.add(createOptionMap('o6', 'Account Manager Dédié', true));
                optionList.add(createOptionMap('o7', 'Stockage Illimité', true));
                optionList.add(createOptionMap('o8', 'SLA garanti à 99.9%', true));
            }
            
            return optionList;
        } catch (Exception e) {
            throw new AuraHandledException('Erreur options: ' + e.getMessage());
        }
    }

    private static Map<String, Object> createOptionMap(String id, String name, Boolean isRequired) {
        Map<String, Object> opt = new Map<String, Object>();
        opt.put('id', id);
        opt.put('name', name);
        opt.put('isRequired', isRequired);
        return opt;
    }

    @AuraEnabled
    public static void createPlanRequest(String planName, String message, String currencyIsoCode) {
        try {
            Id userId = UserInfo.getUserId();
            User u = [SELECT ContactId FROM User WHERE Id = :userId LIMIT 1];

            Case newCase = new Case();
            newCase.Subject      = 'Demande [Subscription Request ] - ' + planName;
            newCase.Description  = message;
            newCase.Origin       = 'Web';
            newCase.Status       = 'New';
            newCase.Priority     = 'Medium';
            newCase.Type         = 'Subscription Request';
            newCase.OwnerId = '00Gg8000003XoHF';
        

            if (String.isNotBlank(currencyIsoCode)) {
                newCase.CurrencyIsoCode = currencyIsoCode;
            }

            if (u.ContactId != null) {
                newCase.ContactId = u.ContactId;
            }

            insert newCase;

        } catch (Exception e) {
            throw new AuraHandledException('Erreur lors de la création du ticket : ' + e.getMessage());
        }
    }

}