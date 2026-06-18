import { LightningElement, track, wire } from 'lwc';
import createTicketsFromPortal from '@salesforce/apex/SubScriber_SupportController.createTicketsFromPortal';
import getActiveProducts from '@salesforce/apex/SubScriber_SupportController.getActiveProducts';
import getRequestTypes from '@salesforce/apex/SubScriber_SupportController.getRequestTypes';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import userId from '@salesforce/user/Id';

import labelTitle from '@salesforce/label/c.Support_Form_Title';
import labelRequestType from '@salesforce/label/c.Field_Request_Type';
import labelSelectType from '@salesforce/label/c.Placeholder_Select_Type';
import labelProductService from '@salesforce/label/c.Field_Product_Service';
import labelSourceProducts from '@salesforce/label/c.Source_Label_Products';
import labelSelectedProducts from '@salesforce/label/c.Selected_Label_Products';
import labelMessageDesc from '@salesforce/label/c.Field_Message_Desc';
import labelPlaceholderMsg from '@salesforce/label/c.Placeholder_Message';
import labelBtnCancel from '@salesforce/label/c.Btn_Cancel';
import labelBtnSubmit from '@salesforce/label/c.Btn_Submit';
import labelWarningTitle from '@salesforce/label/c.Toast_Warning_Title';
import labelWarningMsg from '@salesforce/label/c.Toast_Warning_Msg';
import labelSuccessTitle from '@salesforce/label/c.Toast_Success_Title';
import labelSuccessMsg from '@salesforce/label/c.Toast_Success_Msg';

export default class SubScriberSupportForm extends LightningElement {
    @track selectedProducts = [];
    @track productOptions = [];
    @track typeOptions = [];
    requestType = '';
    userMessage = '';
    currentUserId = userId;

    labels = {
        title: labelTitle,
        requestType: labelRequestType,
        selectType: labelSelectType,
        productService: labelProductService,
        sourceProducts: labelSourceProducts,
        selectedProducts: labelSelectedProducts,
        messageDesc: labelMessageDesc,
        placeholderMsg: labelPlaceholderMsg,
        btnCancel: labelBtnCancel,
        btnSubmit: labelBtnSubmit
    };

    @wire(getRequestTypes)
    wiredTypes({ error, data }) {
        if (data) {
            this.typeOptions = data;
        } else if (error) {
            console.error('Erreur chargement types:', error);
        }
    }

    @wire(getActiveProducts)
    wiredProducts({ error, data }) {
        if (data) {
            this.productOptions = data;
        } else if (error) {
            console.error('Erreur chargement produits:', error);
        }
    }

    handleProductChange(event) { 
        this.selectedProducts = event.detail.value; 
    }
    handleTypeChange(event) { 
        this.requestType = event.detail.value; 
    }
    handleMessageChange(event) { 
        this.userMessage = event.detail.value; 
    }

    handleCancel() {
        this.selectedProducts = [];
        this.requestType = '';
        this.userMessage = '';
    }

    handleSubmit() {
        if (!this.requestType || 
            this.selectedProducts.length === 0 || 
            !this.userMessage) {
            this.showToast(
                labelWarningTitle, 
                labelWarningMsg, 
                'warning'
            );
            return;
        }

        createTicketsFromPortal({
            selectedProducts: this.selectedProducts,
            requestType: this.requestType,
            userMessage: this.userMessage,
            caseOrigin: 'Portal',
            currentUserId: this.currentUserId
        })
        .then(() => {
            this.showToast(
                labelSuccessTitle, 
                labelSuccessMsg, 
                'success'
            );
            this.handleCancel();
        })
        .catch(error => {
            console.error('Erreur:', error);
            this.showToast(
                'Erreur', 
                error.body?.message || 'Erreur inconnue', 
                'error'
            );
        });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({ title, message, variant })
        );
    }
}