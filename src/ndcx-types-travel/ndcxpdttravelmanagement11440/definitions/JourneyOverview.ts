import { JourneyPriceClass } from "./JourneyPriceClass";

/**
 * JourneyOverview
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface JourneyOverview {
    /** ID_Type|xs:token */
    PriceClassRefID?: string;
    /** JourneyPriceClass[] */
    JourneyPriceClass?: Array<JourneyPriceClass>;
}
