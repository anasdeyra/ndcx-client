import { Service9 } from "./Service9";

/**
 * OfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface OfferItem3 {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** Service[] */
    Service?: Array<Service9>;
}
