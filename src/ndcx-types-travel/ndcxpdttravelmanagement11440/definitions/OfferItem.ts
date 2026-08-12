import { Service } from "./Service";

/**
 * OfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface OfferItem {
    /** ID_Type|xsd:token */
    OfferItemID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** Service[] */
    Service?: Array<Service>;
}
