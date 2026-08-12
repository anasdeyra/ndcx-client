import { ContactInfo10 } from "./ContactInfo10";

/**
 * Aggregator
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Aggregator8 {
    /** ID_Type|xs:token */
    AggregatorID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo10>;
}
