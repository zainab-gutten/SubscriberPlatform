public without sharing class SubScriber_SupportController {
    
    @AuraEnabled(cacheable=true)
    public static List<Map<String, String>> getActiveProducts() {
        List<Map<String, String>> options = 
            new List<Map<String, String>>();
        
        List<String> validFamilies = new List<String>{
            'Add-Ons', 'Subscriptions', 'One-Time Fees'
        };
        
        for (Product2 prod : [
            SELECT Id, Name, Family 
            FROM Product2 
            WHERE IsActive = true 
            AND Family IN :validFamilies 
            ORDER BY Family, Name 
            LIMIT 100
        ]) {
            Map<String, String> opt = 
                new Map<String, String>();
            opt.put('label', prod.Name);
            opt.put('value', prod.Name); 
            options.add(opt);
        }
        return options;
    }

    @AuraEnabled
    public static void createTicketsFromPortal(
        List<String> selectedProducts, 
        String requestType, 
        String userMessage, 
        String caseOrigin,
        String currentUserId
    ) {
        try {
            Map<String, Object> flowInputs = 
                new Map<String, Object>();
            flowInputs.put('CurrentUserId', currentUserId);
            flowInputs.put('RequestType', requestType);
            flowInputs.put('UserMessage', userMessage);
            flowInputs.put('CaseOrigin', caseOrigin);
            flowInputs.put('SelectedProductsCollection', 
                selectedProducts);

            Flow.Interview.SubScriber_Case_Flow myFlow = 
                new Flow.Interview.SubScriber_Case_Flow(
                    flowInputs);
            myFlow.start();
            
        } catch (Exception e) {
            throw new AuraHandledException(
                'Erreur : ' + e.getMessage()
            );
        }
    }

    @AuraEnabled(cacheable=true)
    public static List<Map<String, String>> getRequestTypes() {
        List<Map<String, String>> options = 
            new List<Map<String, String>>();
        
        Schema.DescribeFieldResult fieldResult = 
            Case.Type.getDescribe();
        List<Schema.PicklistEntry> pList = 
            fieldResult.getPicklistValues();
        
        for (Schema.PicklistEntry ple : pList) {
            if (ple.isActive()) {
                Map<String, String> opt = 
                    new Map<String, String>();
                opt.put('label', ple.getLabel()); 
                opt.put('value', ple.getValue()); 
                options.add(opt);
            }
        }
        return options;
    }
}