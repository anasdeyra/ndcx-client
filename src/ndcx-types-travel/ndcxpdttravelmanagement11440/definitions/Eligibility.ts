import { FlightAssociations1 } from "./FlightAssociations1";

/**
 * Eligibility
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Eligibility {
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** ID_Type|xs:token */
    PriceClassRefID?: Array<string>;
    /** FlightAssociations */
    FlightAssociations?: FlightAssociations1;
}
