import { InvoiceEmailContact1 } from "./InvoiceEmailContact1";

/**
 * Email
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Email1 {
    /** InvoiceEmailContact */
    InvoiceEmailContact?: InvoiceEmailContact1;
    /** StringLength1to32 */
    Alias?: string;
    /** StringLength1to32 */
    Reference?: string;
}
