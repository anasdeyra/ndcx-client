import { Contacts } from "./Contacts";

/**
 * Group
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Group2 {
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** xsd:positiveInteger */
    PassengerCount?: string;
    /** Contacts */
    Contacts?: Contacts;
}
