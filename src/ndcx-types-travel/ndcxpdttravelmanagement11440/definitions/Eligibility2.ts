import { FlightAssociations6 } from "./FlightAssociations6";

/**
 * Eligibility
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Eligibility2 {
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** ID_Type|xs:token */
    PriceClassRefID?: Array<string>;
    /** FlightAssociations */
    FlightAssociations?: FlightAssociations6;
}
