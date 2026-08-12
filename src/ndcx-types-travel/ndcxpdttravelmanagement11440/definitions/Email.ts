import { InvoiceEmailContact } from "./InvoiceEmailContact";

/**
 * Email
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Email {
    /** InvoiceEmailContact */
    InvoiceEmailContact?: InvoiceEmailContact;
    /** StringLength1to32 */
    Alias?: string;
    /** StringLength1to32 */
    Reference?: string;
}
