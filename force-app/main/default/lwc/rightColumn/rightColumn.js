import { LightningElement } from 'lwc';
// Importation des labels pour le bloc Support
import LABEL_SUPPORT_TITLE from '@salesforce/label/c.SubScriber_Title_Support';
import LABEL_OPEN_TICKET from '@salesforce/label/c.SubScriber_Link_OpenTicket';
import LABEL_CONTACT_SUPPORT from '@salesforce/label/c.SubScriber_Link_ContactSupport';

// Importation des labels pour le bloc Informations
import LABEL_INFO_TITLE from '@salesforce/label/c.SubScriber_Title_MyInfo';
import LABEL_UPDATE_PROFILE from '@salesforce/label/c.SubScriber_Link_UpdateProfile';
import LABEL_ACCOUNT_SETTINGS from '@salesforce/label/c.SubScriber_Link_AccountSettings';

export default class RightColumn extends LightningElement {
    // On expose les labels au HTML
    label = {
        supportTitle: LABEL_SUPPORT_TITLE,
        openTicket: LABEL_OPEN_TICKET,
        contactSupport: LABEL_CONTACT_SUPPORT,
        infoTitle: LABEL_INFO_TITLE,
        updateProfile: LABEL_UPDATE_PROFILE,
        accountSettings: LABEL_ACCOUNT_SETTINGS
    };
}