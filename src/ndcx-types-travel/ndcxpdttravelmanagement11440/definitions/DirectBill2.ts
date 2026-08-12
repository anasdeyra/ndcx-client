import { ContactInfo3 } from "./ContactInfo3";

/**
 * DirectBill
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface DirectBill2 {
    /** ID_Type|xs:token */
    OrgID?: string;
    /** NameType|xs:token */
    OrgName?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo3;
}
