import { Bdc4 } from "./Bdc4";
import { Desc9 } from "./Desc9";

/**
 * BaggageDisclosure
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface BaggageDisclosure3 {
    /** ID_Type|xs:token */
    BaggageDisclosureID?: string;
    /** BaggageDisclosureRuleTypeCodeType|BaggageDisclosureRuleTypeContentType */
    RuleTypeCode?: string;
    /** ID_Type|xs:token */
    CommercialAgreementID?: string;
    /** IndType|xs:boolean */
    DeferralInd?: boolean;
    /** IndType|xs:boolean */
    FixedPrePaidInd?: boolean;
    /** IndType|xs:boolean */
    CheckInChargesInd?: boolean;
    /** BDC */
    BDC?: Bdc4;
    /** Desc[] */
    Desc?: Array<Desc9>;
}
