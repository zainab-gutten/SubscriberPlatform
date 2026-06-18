public without sharing class SubScriber_ProfileController {
    
    @AuraEnabled(cacheable=true)
    public static Map<String, Object> getUserProfile() {
        try {
            User u = [
                SELECT Id, FirstName, LastName, 
                       Email, Phone, Title,
                       Contact.AccountId,
                       Contact.Account.Name
                FROM User 
                WHERE Id = :UserInfo.getUserId() 
                LIMIT 1
            ];
            
            Map<String, Object> profile = 
                new Map<String, Object>();
            profile.put('firstName', u.FirstName);
            profile.put('lastName', u.LastName);
            profile.put('email', u.Email);
            profile.put('phone', u.Phone);
            profile.put('title', u.Title);
            profile.put('company', 
                u.Contact?.Account?.Name);
            return profile;
            
        } catch(Exception e) {
            throw new AuraHandledException(
                e.getMessage());
        }
    }
    
    @AuraEnabled(cacheable=true)
    public static String getCompanyName() {
        try {
            User u = [
                SELECT Contact.Account.Name 
                FROM User 
                WHERE Id = :UserInfo.getUserId() 
                LIMIT 1
            ];
            return u.Contact?.Account?.Name;
        } catch(Exception e) {
            throw new AuraHandledException(
                e.getMessage());
        }
    }
    
    @AuraEnabled
    public static void updateUserProfile(
        String firstName,
        String lastName,
        String phone,
        String title,
        String companyName
    ) {
        try {
            User u = new User();
            u.Id = UserInfo.getUserId();
            u.FirstName = firstName;
            u.LastName = lastName;
            u.Phone = phone;
            u.Title = title;
                
            update u;
        } catch(Exception e) {
            throw new AuraHandledException(
                e.getMessage());
        }
    }
    @AuraEnabled(cacheable=true)
public static String getUserEmail() {
    User u = [
        SELECT Username 
        FROM User 
        WHERE Id = :UserInfo.getUserId() 
        LIMIT 1
    ];
    return u.Username;
}

@AuraEnabled
public static void resetPassword() {
    try {
        User u = [
            SELECT Id 
            FROM User 
            WHERE Id = :UserInfo.getUserId() 
            LIMIT 1
        ];
        System.resetPassword(u.Id, true);
    } catch (Exception e) {
        throw new AuraHandledException(
            e.getMessage());
    }
}
}