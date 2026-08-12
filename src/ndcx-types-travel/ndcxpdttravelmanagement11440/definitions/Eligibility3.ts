import { FlightAssociations7 } from "./FlightAssociations7";

/**
 * Eligibility
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Eligibility3 {
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** ID_Type|xs:token */
    PriceClassRefID?: Array<string>;
    /** FlightAssociations */
    FlightAssociations?: FlightAssociations7;
}
