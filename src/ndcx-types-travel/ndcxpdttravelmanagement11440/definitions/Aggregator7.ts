import { ContactInfo9 } from "./ContactInfo9";

/**
 * Aggregator
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface Aggregator7 {
    /** ID_Type|xs:token */
    AggregatorID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo9>;
}
