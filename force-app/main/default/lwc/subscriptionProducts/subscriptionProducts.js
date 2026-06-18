import { LightningElement, wire } from 'lwc';
import getOpportunityProducts from '@salesforce/apex/SubScriber_OpportunityController.getOpportunityProducts';

// Importation de tous tes Custom Labels
import LABEL_TITLE from '@salesforce/label/c.SubScriber_MyProducts_Title';
import LABEL_SUBTITLE from '@salesforce/label/c.SubScriber_MyProducts_Subtitle';
import LABEL_ACTIVE_BADGE from '@salesforce/label/c.SubScriber_Product_ActiveBadge';
import LABEL_ALLOCATED_QTY from '@salesforce/label/c.SubScriber_Product_AllocatedQty';
import LABEL_CATALOG_PRICE from '@salesforce/label/c.SubScriber_Product_CatalogPrice';
import LABEL_PRICE_UNIT from '@salesforce/label/c.SubScriber_Product_PriceUnit';
import LABEL_MANAGE_BUTTON from '@salesforce/label/c.SubScriber_Product_ManageButton';
// Nouveau Label Ajouté :
import LABEL_EMPTY_STATE from '@salesforce/label/c.SubScriber_MyProducts_EmptyState';

export default class SubscriptionProducts extends LightningElement {
    label = { 
        title: LABEL_TITLE,
        subtitle: LABEL_SUBTITLE,
        activeBadge: LABEL_ACTIVE_BADGE,
        allocatedQty: LABEL_ALLOCATED_QTY,
        catalogPrice: LABEL_CATALOG_PRICE,
        priceUnit: LABEL_PRICE_UNIT,
        manageButton: LABEL_MANAGE_BUTTON,
        emptyState: LABEL_EMPTY_STATE // Accessible maintenant dans le HTML
    };
    
    products;
    error;

    @wire(getOpportunityProducts)
    wiredProducts({ error, data }) {
        if (data) {
            this.products = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.products = undefined;
        }
    }
}