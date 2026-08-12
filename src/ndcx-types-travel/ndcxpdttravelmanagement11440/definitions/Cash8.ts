import { PostalAddress9 } from "./PostalAddress9";

/**
 * Cash
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface Cash8 {
    /** ID_Type|xs:token */
    ReceiptID?: string;
    /** ID_Type|xs:token */
    TerminalID?: string;
    /** CollectionAddress */
    CollectionAddress?: PostalAddress9;
}
