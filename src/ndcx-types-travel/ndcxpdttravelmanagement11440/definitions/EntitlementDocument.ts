import { Country3 } from "./Country3";
import { OwnerVerification } from "./OwnerVerification";

/**
 * EntitlementDocument
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface EntitlementDocument {
    /** TextType|xs:string */
    DocumentType?: string;
    /** TextType|xs:string */
    Number?: string;
    /** Country */
    Country?: Country3;
    /** TextType|xs:string */
    SubDocumentType?: string;
    /** TextType|xs:string */
    LocationCode?: string;
    /** TextType|xs:string */
    CommunityCode?: string;
    /** OwnerVerification */
    OwnerVerification?: OwnerVerification;
}
