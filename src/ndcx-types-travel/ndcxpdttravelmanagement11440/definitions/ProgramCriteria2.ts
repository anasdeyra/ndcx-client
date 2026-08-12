import { PrePaidCertificate2 } from "./PrePaidCertificate2";
import { ProgamContract2 } from "./ProgamContract2";
import { ProgramAccount2 } from "./ProgramAccount2";
import { ProgramOwner2 } from "./ProgramOwner2";

/**
 * ProgramCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ProgramCriteria2 {
    /** TextType|xs:string */
    MemberStatusText?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ProgramTypeCodeType|ProgramTypeCodeContentType */
    TypeCode?: string;
    /** Pre-paidCertificate[] */
    "Pre-paidCertificate"?: Array<PrePaidCertificate2>;
    /** ProgamContract */
    ProgamContract?: ProgamContract2;
    /** ProgramAccount[] */
    ProgramAccount?: Array<ProgramAccount2>;
    /** ProgramOwner */
    ProgramOwner?: ProgramOwner2;
}
