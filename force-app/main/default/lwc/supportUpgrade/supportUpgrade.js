import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class SupportUpgrade extends LightningElement {
    @track requestType = 'Mise à niveau';
    @track selectedProduct = 'SaaS Core Platform';

    get typeOptions() {
        return [
            { label: 'Mise à niveau', value: 'Mise à niveau' },
            { label: 'Support Technique', value: 'Support' },
            { label: 'Question Facturation', value: 'Facturation' }
        ];
    }

   get productOptions() {
    return [
        // --- LES ABONNEMENTS / PACKAGES (Subscriptions) ---
        { label: 'SaaS Basic', value: 'BASIC-001' },
        { label: 'SaaS Pro', value: 'PRO-001' },
        { label: 'SaaS Enterprise', value: 'ENT-001' },
        { label: 'SaaS Pro Bundle', value: 'B-PRO-001' },
        { label: 'SaaS Enterprise Bundle', value: 'B-ETP-001' },

        // --- LES MODULES COMPLÉMENTAIRES (Add-Ons) ---
        { label: 'Priority Support', value: 'ADD-SUP-001' },
        { label: 'Extra Storage 100GB', value: 'ADD-STORAGE-001' },
        { label: 'API Access', value: 'ADD-API-001' },

        // --- LES FRAIS UNIQUES (One-Time Fees) ---
        { label: 'Onboarding Fee', value: 'ONB-001' }
    ];
    }

    handleChange(event) {
        const field = event.target.name;
        if (field === 'requestType') this.requestType = event.detail.value;
        if (field === 'product') this.selectedProduct = event.detail.value;
    }

    handleSubmit() {
        // Logique pour créer une Case (Requête) dans Salesforce
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Succès',
                message: 'Votre demande a été envoyée avec succès !',
                variant: 'success'
            })
        );
    }
}