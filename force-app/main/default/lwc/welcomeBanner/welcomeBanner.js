import { LightningElement, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import Id from '@salesforce/user/Id';

// Fields to retrieve the Name and the specific Account Region via the Contact relationship
import USER_NAME_FIELD from '@salesforce/schema/User.Name';
import ACCOUNT_REGION_FIELD from '@salesforce/schema/User.Contact.Account.BillingCountry'; 

export default class WelcomeBanner extends LightningElement {
    userId = Id;

    // We wire the record and pull the User Name and the nested Account Region
    @wire(getRecord, { 
        recordId: '$userId', 
        fields: [USER_NAME_FIELD, ACCOUNT_REGION_FIELD] 
    })
    user;

    get userName() {
        return getFieldValue(this.user.data, USER_NAME_FIELD);
    }

    get userRegion() {
        // This retrieves the BillingCountry from the Account related to the User's Contact
        const region = getFieldValue(this.user.data, ACCOUNT_REGION_FIELD);
        return region ? region : 'Morocco'; // Fallback to Morocco if the field is empty
    }

    get welcomeMessage() {
        // Uses the dynamic username retrieved from the wire service
        return `Bienvenue sur votre Tableau de Bord Personnel, ${this.userName || ''}`;
    }
}