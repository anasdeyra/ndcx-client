import { ContactInfo4 } from "./ContactInfo4";

/**
 * EnabledSystem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface EnabledSystem3 {
    /** ID_Type|xs:token */
    SystemID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo4>;
}
