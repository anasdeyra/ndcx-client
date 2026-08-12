import { ContactInfo6 } from "./ContactInfo6";

/**
 * Aggregator
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Aggregator5 {
    /** ID_Type|xs:token */
    AggregatorID?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo6>;
}
