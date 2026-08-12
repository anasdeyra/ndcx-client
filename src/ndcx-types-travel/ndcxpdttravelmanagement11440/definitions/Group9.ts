import { Contacts3 } from "./Contacts3";

/**
 * Group
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Group9 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** xs:positiveInteger */
    PassengerCount?: string;
    /** Contacts */
    Contacts?: Contacts3;
}
