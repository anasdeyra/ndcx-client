import { Bdc2 } from "./Bdc2";
import { Desc5 } from "./Desc5";

/**
 * BaggageDisclosure
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface BaggageDisclosure1 {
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
    BDC?: Bdc2;
    /** Desc[] */
    Desc?: Array<Desc5>;
}
