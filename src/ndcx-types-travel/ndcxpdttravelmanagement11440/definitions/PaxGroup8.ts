import { ContactInfo13 } from "./ContactInfo13";

/**
 * PaxGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PaxGroup8 {
    /** ID_Type|xs:token */
    GroupID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** QtyType|xs:decimal */
    IntendedPaxQty?: number;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo13>;
}
