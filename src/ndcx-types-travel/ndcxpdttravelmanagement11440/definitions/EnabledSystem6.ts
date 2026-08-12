import { ContactInfo7 } from "./ContactInfo7";

/**
 * EnabledSystem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface EnabledSystem6 {
    /** ID_Type|xs:token */
    SystemID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo7>;
}
