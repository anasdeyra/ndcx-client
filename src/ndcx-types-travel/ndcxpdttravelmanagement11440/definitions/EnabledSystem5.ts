import { ContactInfo6 } from "./ContactInfo6";

/**
 * EnabledSystem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface EnabledSystem5 {
    /** ID_Type|xs:token */
    SystemID?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo6>;
}
