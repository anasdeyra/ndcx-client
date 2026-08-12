import { Remark3 } from "./Remark3";

/**
 * PriceVarianceRule
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface PriceVarianceRule1 {
    /** ID_Type|xs:token */
    RuleID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    RuleName?: string;
    /** xs:decimal */
    AcceptableVarianceAmount?: number;
    /** PercentType|xs:decimal */
    AcceptableVariancePercent?: number;
    /** DurationType|xs:duration */
    EffectivePeriodDuration?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    OwnerName?: string;
    /** Remark[] */
    Remark?: Array<Remark3>;
}
