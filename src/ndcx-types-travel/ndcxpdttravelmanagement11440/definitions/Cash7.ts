import { PostalAddress8 } from "./PostalAddress8";

/**
 * Cash
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Cash7 {
    /** ID_Type|xs:token */
    ReceiptID?: string;
    /** ID_Type|xs:token */
    TerminalID?: string;
    /** CollectionAddress */
    CollectionAddress?: PostalAddress8;
}
