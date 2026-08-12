import { ContactInfo2 } from "./ContactInfo2";

/**
 * EnabledSystem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface EnabledSystem1 {
    /** ID_Type|xs:token */
    SystemID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo2>;
}
