import { Bdc3 } from "./Bdc3";
import { Desc7 } from "./Desc7";

/**
 * BaggageDisclosure
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface BaggageDisclosure2 {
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
    BDC?: Bdc3;
    /** Desc[] */
    Desc?: Array<Desc7>;
}
