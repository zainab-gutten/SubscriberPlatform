import { LightningElement, wire, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getCurrentPlanProductCode from '@salesforce/apex/SubScriber_CatalogueController.getCurrentPlanProductCode';
import getBundleOptions from '@salesforce/apex/SubScriber_CatalogueController.getBundleOptions';
import createPlanRequest from '@salesforce/apex/SubScriber_CatalogueController.createPlanRequest';

// Importation de tous les Custom Labels (Existants et Nouveaux)
import labelTitle from '@salesforce/label/c.SubScriber_Catalog_Title';
import labelSubtitle from '@salesforce/label/c.SubScriber_Catalog_Subtitle';
import labelCurrentPlan from '@salesforce/label/c.SubScriber_Current_Plan';
import labelRequestBtn from '@salesforce/label/c.SubScriber_Request_Btn';
import labelOptionsTitle from '@salesforce/label/c.SubScriber_Options_Title';
import labelRequired from '@salesforce/label/c.SubScriber_Required';
import labelAddonsTitle from '@salesforce/label/c.SubScriber_Addons_Title';
import labelAddonsSub from '@salesforce/label/c.SubScriber_Addons_Sub';
import labelHideOptions from '@salesforce/label/c.SubScriber_Hide_Options';
import labelShowOptions from '@salesforce/label/c.SubScriber_Show_Options';

import labelDescBasic from '@salesforce/label/c.SubScriber_Desc_Basic';
import labelDescPro from '@salesforce/label/c.SubScriber_Desc_Pro';
import labelDescEnterprise from '@salesforce/label/c.SubScriber_Desc_Enterprise';

// Nouveaux Custom Labels pour la Modal et le Message de Succès
import labelPlanSummary from '@salesforce/label/c.SubScriber_Modal_Plan_Summary';
import labelYourMessage from '@salesforce/label/c.SubScriber_Your_Message';
import labelCurrency from '@salesforce/label/c.SubScriber_Modal_Currency';
import labelSuccessMsg from '@salesforce/label/c.SubScriber_Modal_Success_Message';

export default class ProduitCatalogue extends LightningElement {

    labels = {
        title: labelTitle,
        subtitle: labelSubtitle,
        currentPlan: labelCurrentPlan,
        requestBtn: labelRequestBtn,
        optionsTitle: labelOptionsTitle,
        required: labelRequired,
        addonsTitle: labelAddonsTitle,
        addonsSub: labelAddonsSub,
        hideOptions: labelHideOptions,
        showOptions: labelShowOptions,
        modalHeader: 'Modal Header',
        planSummary: labelPlanSummary,
        yourMessage: labelYourMessage,
        currency: labelCurrency,
        selectCurrency: 'Select Currency',
        successMsg: labelSuccessMsg
    };

    @track plans = [];
    @track addonModules = [];
    @track showFlowModal = false;
    @track selectedPlanName = '';
    @track requestMessage = '';
    @track requestCurrency = '';
    @track isSubmitting = false;
    currentProductCode;

    @wire(getCurrentPlanProductCode)
    wiredPlan({ error, data }) {
        if (data !== undefined) {
            this.currentProductCode = data;
            this.initializeCatalog();
        } else if (error) {
            console.error('Erreur initialisation code plan :', error);
            this.initializeCatalog();
        }
    }

    initializeCatalog() {
        this.plans = [
            {
                id: 'p1',
                name: 'SaaS Basic',
                desc: labelDescBasic,
                isCurrent: this.currentProductCode === 'SAAS_BASIC',
                btnLabel: this.currentProductCode === 'SAAS_BASIC' ? this.labels.currentPlan : this.labels.requestBtn,
                btnClass: this.currentProductCode === 'SAAS_BASIC' ? 'btn-plan btn-current' : 'btn-plan btn-available',
                disabled: this.currentProductCode === 'SAAS_BASIC',
                showDetails: false,
                hasOptions: false,
                options: []
            },
            {
                id: 'p2',
                name: 'SaaS Pro',
                desc: labelDescPro,
                isCurrent: this.currentProductCode === 'SAAS_PRO',
                btnLabel: this.currentProductCode === 'SAAS_PRO' ? this.labels.currentPlan : this.labels.requestBtn,
                btnClass: this.currentProductCode === 'SAAS_PRO' ? 'btn-plan btn-current' : 'btn-plan btn-available',
                disabled: this.currentProductCode === 'SAAS_PRO',
                showDetails: false,
                hasOptions: true,
                options: [
                    { id: 'pro0', name: 'SaaS Pro', isRequired: true },
                    { id: 'pro1', name: 'API Access', isRequired: false },
                    { id: 'pro2', name: 'Priority Support', isRequired: false },
                    { id: 'pro3', name: 'Extra Storage 100GB', isRequired: false }
                ]
            },
            {
                id: 'p3',
                name: 'SaaS Enterprise',
                desc: labelDescEnterprise,
                isCurrent: this.currentProductCode === 'SAAS_ENTERPRISE',
                btnLabel: this.currentProductCode === 'SAAS_ENTERPRISE' ? this.labels.currentPlan : this.labels.requestBtn,
                btnClass: this.currentProductCode === 'SAAS_ENTERPRISE' ? 'btn-plan btn-current' : 'btn-plan btn-available',
                disabled: this.currentProductCode === 'SAAS_ENTERPRISE',
                showDetails: false,
                hasOptions: true,
                options: [
                    { id: 'e1', name: 'Priority Support', isRequired: true },
                    { id: 'e2', name: 'SaaS Enterprise', isRequired: true },
                    { id: 'e3', name: 'API Access', isRequired: false },
                    { id: 'e4', name: 'Extra Storage 100GB', isRequired: false }
                ]
            }
        ];

        this.addonModules = [
            { id: 'A1', name: 'Extra Storage', icon: 'utility:database' },
            { id: 'A2', name: 'Priority Support', icon: 'utility:question_ul' },
            { id: 'A3', name: 'API Access', icon: 'utility:chart' }
        ];
    }

    toggleDetails(event) {
        const planId = event.target.dataset.id;
        const planName = event.target.dataset.name;
        let currentPlan = this.plans.find(p => p.id === planId);

        if (currentPlan) {
            if (!currentPlan.showDetails && currentPlan.options.length === 0) {
                getBundleOptions({ planName: planName })
                    .then(result => {
                        this.plans = this.plans.map(p => {
                            if (p.id === planId) {
                                return { ...p, showDetails: true, options: result };
                            }
                            return p;
                        });
                    })
                    .catch(error => {
                        console.error('Erreur options:', error);
                    });
            } else {
                this.plans = this.plans.map(p => {
                    if (p.id === planId) {
                        return { ...p, showDetails: !p.showDetails };
                    }
                    return p;
                });
            }
        }
    }

    handlePlanRequest(event) {
        event.preventDefault();
        this.selectedPlanName = event.target.dataset.name;
        this.requestMessage = '';
        this.requestCurrency = '';
        this.showFlowModal = true;
    }

    closeFlowModal() {
        this.showFlowModal = false;
        this.selectedPlanName = '';
        this.requestMessage = '';
        this.requestCurrency = '';
    }

    handleMessageChange(event) {
        this.requestMessage = event.target.value;
    }

    handleCurrencyChange(event) {
        this.requestCurrency = event.target.value;
    }

    handleSubmitRequest() {
        this.isSubmitting = true;
        createPlanRequest({
            planName: this.selectedPlanName,
            message: this.requestMessage,
            currency: this.requestCurrency
        })
            .then(() => {
                this.isSubmitting = false;
                this.closeFlowModal();
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Succès',
                        message: this.labels.successMsg, // Utilisation du Custom Label bilingue
                        variant: 'success'
                    })
                );
            })
            .catch(error => {
                this.isSubmitting = false;
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Erreur',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
}