import { ContactInfo2 } from "./ContactInfo2";

/**
 * Aggregator
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Aggregator1 {
    /** ID_Type|xs:token */
    AggregatorID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo2>;
}
