import { OfferItemTimeLimits } from "./OfferItemTimeLimits";
import { OfferItemType1 } from "./OfferItemType1";

/**
 * CreateTravelOrderItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface CreateTravelOrderItem {
    /** ID_Type|xs:token */
    OfferItemRefID?: string;
    /** OfferItemTimeLimits[] */
    OfferItemTimeLimits?: Array<OfferItemTimeLimits>;
    /** OfferItemType */
    OfferItemType?: OfferItemType1;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** URI_Type|xs:anyURI */
    WebAddressURI?: string;
}
