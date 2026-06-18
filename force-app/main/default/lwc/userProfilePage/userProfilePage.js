import { LightningElement, wire, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import Id from '@salesforce/user/Id';
import getCompanyName from 
    '@salesforce/apex/SubScriber_ProfileController.getCompanyName';
import resetPassword from
    '@salesforce/apex/SubScriber_ProfileController.resetPassword';

import labelTitle from 
    '@salesforce/label/c.Profile_Title';
import labelSubtitle from 
    '@salesforce/label/c.Profile_Subtitle';
import labelPersonalInfo from 
    '@salesforce/label/c.Profile_Personal_Info';
import labelSave from 
    '@salesforce/label/c.Profile_Save';
import labelChangePassword from 
    '@salesforce/label/c.Profile_Change_Password';
import labelCompanyHelp from 
    '@salesforce/label/c.Profile_Company_Help';
import labelSuccessMsg from 
    '@salesforce/label/c.Profile_Success_Msg';
import labelResetSent from 
    '@salesforce/label/c.Profile_Reset_Sent';

export default class UserProfilePage extends LightningElement {

    userId = Id;
    companyName = '';
    @track showSavePopup = false;
    @track showResetPopup = false;

    labels = {
        title: labelTitle,
        subtitle: labelSubtitle,
        personalInfo: labelPersonalInfo,
        save: labelSave,
        changePassword: labelChangePassword,
        companyHelp: labelCompanyHelp,
        successMsg: labelSuccessMsg,
        resetSent: labelResetSent
    };

    @wire(getCompanyName)
    wiredCompany({ data, error }) {
        if (data) {
            this.companyName = data;
        } else if (error) {
            console.error('Company error:', 
                JSON.stringify(error));
        }
    }

    handleSuccess() {
        this.showSavePopup = true;
        this.showResetPopup = false;
    }

    navigateToPasswordReset() {
        resetPassword()
            .then(() => {
                this.showResetPopup = true;
                this.showSavePopup = false;
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Erreur',
                        message: error.body?.message 
                                 || 'Erreur inconnue',
                        variant: 'error'
                    })
                );
            });
    }

    closePopup() {
        this.showSavePopup = false;
        this.showResetPopup = false;
    }

    stopPropagation(event) {
        event.stopPropagation();
    }
}