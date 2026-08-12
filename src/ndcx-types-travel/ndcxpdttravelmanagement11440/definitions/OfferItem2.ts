import { Service4 } from "./Service4";

/**
 * OfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface OfferItem2 {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** Service[] */
    Service?: Array<Service4>;
}
