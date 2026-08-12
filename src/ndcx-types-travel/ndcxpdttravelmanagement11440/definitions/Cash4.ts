import { PostalAddress4 } from "./PostalAddress4";
import { TravelAgent3 } from "./TravelAgent3";

/**
 * Cash
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Cash4 {
    /** ID_Type|xs:token */
    ReceiptID?: string;
    /** ID_Type|xs:token */
    TerminalID?: string;
    /** CollectionAddress */
    CollectionAddress?: PostalAddress4;
    /** TravelAgent */
    TravelAgent?: TravelAgent3;
}
