import { OfferItemTimeLimits1 } from "./OfferItemTimeLimits1";
import { OfferItemType2 } from "./OfferItemType2";

/**
 * CreateTravelOrderItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface CreateTravelOrderItem1 {
    /** ID_Type|xs:token */
    OfferItemRefID?: string;
    /** OfferItemTimeLimits[] */
    OfferItemTimeLimits?: Array<OfferItemTimeLimits1>;
    /** OfferItemType */
    OfferItemType?: OfferItemType2;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** URI_Type|xs:anyURI */
    WebAddressURI?: string;
}
