import { Contacts4 } from "./Contacts4";

/**
 * Group
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Group12 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** xs:positiveInteger */
    PassengerCount?: string;
    /** Contacts */
    Contacts?: Contacts4;
}
