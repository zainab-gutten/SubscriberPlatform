import { LightningElement } from 'lwc';

export default class DocumentList extends LightningElement {
    documents = [
        { id: '1', name: 'Contract_2024_Aura.pdf', type: 'Contract', date: '2024-01-12', size: '2.4 MB' },
        { id: '2', name: 'Quote_Q1_Expansion.pdf', type: 'Quote', date: '2024-03-24', size: '1.1 MB' },
        { id: '3', name: 'Invoice_INV_00874.pdf', type: 'Invoice', date: '2024-04-01', size: '450 KB' }
    ];

    handleDownload(event) {
        const docId = event.target.dataset.id;
        // Ici, vous ajouterez la logique pour ouvrir l'URL de téléchargement Salesforce
        console.log('Téléchargement du document : ' + docId);
    }
}