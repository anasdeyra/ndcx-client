import { ContactInfo5 } from "./ContactInfo5";

/**
 * EnabledSystem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface EnabledSystem4 {
    /** ID_Type|xs:token */
    SystemID?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo5>;
}
