import { ContactInfo8 } from "./ContactInfo8";

/**
 * DirectBill
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface DirectBill6 {
    /** ID_Type|xs:token */
    OrgID?: string;
    /** NameType|xs:token */
    OrgName?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo8;
}
