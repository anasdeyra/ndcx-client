import { PrePaidCertificate } from "./PrePaidCertificate";
import { ProgamContract } from "./ProgamContract";
import { ProgramAccount } from "./ProgramAccount";
import { ProgramOwner } from "./ProgramOwner";

/**
 * ProgramCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ProgramCriteria {
    /** TextType|xs:string */
    MemberStatusText?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ProgramTypeCodeType|ProgramTypeCodeContentType */
    TypeCode?: string;
    /** Pre-paidCertificate[] */
    "Pre-paidCertificate"?: Array<PrePaidCertificate>;
    /** ProgamContract */
    ProgamContract?: ProgamContract;
    /** ProgramAccount[] */
    ProgramAccount?: Array<ProgramAccount>;
    /** ProgramOwner */
    ProgramOwner?: ProgramOwner;
}
