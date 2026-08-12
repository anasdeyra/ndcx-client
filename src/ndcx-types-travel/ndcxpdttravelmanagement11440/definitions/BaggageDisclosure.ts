import { Bdc } from "./Bdc";
import { Desc } from "./Desc";

/**
 * BaggageDisclosure
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BaggageDisclosure {
    /** ID_Type|xsd:token */
    BaggageDisclosureID?: string;
    /** BaggageDisclosureRuleTypeCodeType|BaggageDisclosureRuleTypeContentType */
    RuleTypeCode?: string;
    /** ID_Type|xsd:token */
    CommercialAgreementID?: string;
    /** IndType|xs:boolean */
    DeferralInd?: boolean;
    /** IndType|xs:boolean */
    FixedPrePaidInd?: boolean;
    /** IndType|xs:boolean */
    CheckInChargesInd?: boolean;
    /** BDC */
    BDC?: Bdc;
    /** Desc[] */
    Desc?: Array<Desc>;
}
