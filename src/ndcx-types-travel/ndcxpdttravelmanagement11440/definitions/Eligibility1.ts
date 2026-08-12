import { FlightAssociations5 } from "./FlightAssociations5";

/**
 * Eligibility
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Eligibility1 {
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** ID_Type|xs:token */
    PriceClassRefID?: Array<string>;
    /** FlightAssociations */
    FlightAssociations?: FlightAssociations5;
}
