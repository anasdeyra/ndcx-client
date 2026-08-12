import { ContactInfo12 } from "./ContactInfo12";

/**
 * EnabledSystem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface EnabledSystem9 {
    /** ID_Type|xs:token */
    SystemID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo12>;
}
