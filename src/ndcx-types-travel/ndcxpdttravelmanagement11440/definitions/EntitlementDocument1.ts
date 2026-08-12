import { Country7 } from "./Country7";
import { OwnerVerification1 } from "./OwnerVerification1";

/**
 * EntitlementDocument
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface EntitlementDocument1 {
    /** TextType|xs:string */
    DocumentType?: string;
    /** TextType|xs:string */
    Number?: string;
    /** Country */
    Country?: Country7;
    /** TextType|xs:string */
    SubDocumentType?: string;
    /** TextType|xs:string */
    LocationCode?: string;
    /** TextType|xs:string */
    CommunityCode?: string;
    /** OwnerVerification */
    OwnerVerification?: OwnerVerification1;
}
