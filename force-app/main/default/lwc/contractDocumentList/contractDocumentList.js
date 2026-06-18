import { LightningElement, wire, api } from 'lwc';
import getContractDocuments from
    '@salesforce/apex/SubScriber_ContractDocumentController.getContractDocuments';
 
import labelPageTitle from
    '@salesforce/label/c.Doc_Page_Title';
import labelPageSubtitle from
    '@salesforce/label/c.Doc_Page_Subtitle';
import labelContractLabel from
    '@salesforce/label/c.Doc_Contract_Label';
import labelDocTitle from
    '@salesforce/label/c.Doc_Document_Title';
import labelDownloadBtn from
    '@salesforce/label/c.Doc_Download_Btn';
import labelNoDoc from
    '@salesforce/label/c.Doc_No_Document';
import labelEmptyTitle from
    '@salesforce/label/c.Doc_Empty_Title';
import labelEmptySubtitle from
    '@salesforce/label/c.Doc_Empty_Subtitle';
import labelErrorTitle from
    '@salesforce/label/c.Doc_Error_Title';
import labelErrorSubtitle from
    '@salesforce/label/c.Doc_Error_Subtitle';
 
export default class ContractDocumentList
    extends LightningElement {
 
    @api heading = 'Mes Documents Contractuels';
 
    contractList = [];
    isLoading = true;
    hasError = false;
 
    labels = {
        pageTitle:    labelPageTitle,
        pageSubtitle: labelPageSubtitle,
        contractLabel: labelContractLabel,
        docTitle:     labelDocTitle,
        downloadBtn:  labelDownloadBtn,
        noDoc:        labelNoDoc,
        emptyTitle:   labelEmptyTitle,
        emptySubtitle: labelEmptySubtitle,
        errorTitle:   labelErrorTitle,
        errorSubtitle: labelErrorSubtitle
    };
 
    @wire(getContractDocuments)
    wiredDocs({ data, error }) {
        this.isLoading = false;
        if (data) {
            this.contractList = data.map(c => {
                return {
                    contractId:     c.contractId,
                    contractNumber: c.contractNumber,
                    startDate:      c.startDate,
                    endDate:        c.endDate,
                    status:         c.status,
                    documentUrl:    c.documentUrl,
                    hasDoc:         c.hasDoc
                };
            });
            this.hasError = false;
        } else if (error) {
            console.error('ContractDocs Error:',
                JSON.stringify(error));
            this.hasError = true;
        }
    }
 
    get hasContracts() {
        return !this.isLoading &&
               !this.hasError &&
               this.contractList &&
               this.contractList.length > 0;
    }
 
    get isEmpty() {
        return !this.isLoading &&
               !this.hasError &&
               (!this.contractList ||
                this.contractList.length === 0);
    }
}
 
























































































