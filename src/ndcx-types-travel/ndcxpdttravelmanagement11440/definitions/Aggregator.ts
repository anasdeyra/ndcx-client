import { ContactInfo } from "./ContactInfo";

/**
 * Aggregator
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Aggregator {
    /** ID_Type|xsd:token */
    AggregatorID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo>;
}
