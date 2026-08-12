import { ContactInfo1 } from "./ContactInfo1";

/**
 * DirectBill
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface DirectBill {
    /** ID_Type|xs:token */
    OrgID?: string;
    /** NameType|xs:token */
    OrgName?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo1;
}
