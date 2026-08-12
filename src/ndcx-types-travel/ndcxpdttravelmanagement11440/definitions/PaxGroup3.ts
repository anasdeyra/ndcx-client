import { ContactInfo5 } from "./ContactInfo5";

/**
 * PaxGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface PaxGroup3 {
    /** ID_Type|xs:token */
    GroupID?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    Name?: string;
    /** QtyType|xs:decimal */
    IntendedPaxQty?: number;
    /** ContactInfo */
    ContactInfo?: ContactInfo5;
}
