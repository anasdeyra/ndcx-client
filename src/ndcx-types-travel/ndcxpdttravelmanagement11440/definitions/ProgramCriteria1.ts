import { PrePaidCertificate1 } from "./PrePaidCertificate1";
import { ProgamContract1 } from "./ProgamContract1";
import { ProgramAccount1 } from "./ProgramAccount1";
import { ProgramOwner1 } from "./ProgramOwner1";

/**
 * ProgramCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ProgramCriteria1 {
    /** TextType|xs:string */
    MemberStatusText?: string;
    /** NameType|xs:token */
    Name?: string;
    /** ProgramTypeCodeType|ProgramTypeCodeContentType */
    TypeCode?: string;
    /** Pre-paidCertificate[] */
    "Pre-paidCertificate"?: Array<PrePaidCertificate1>;
    /** ProgamContract */
    ProgamContract?: ProgamContract1;
    /** ProgramAccount[] */
    ProgramAccount?: Array<ProgramAccount1>;
    /** ProgramOwner */
    ProgramOwner?: ProgramOwner1;
}
