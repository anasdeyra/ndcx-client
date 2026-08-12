import { Indicator } from "./Indicator";
import { MiniRules } from "./MiniRules";

/**
 * miniRule
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface MiniRule {
    /** AlphaNumericString_Length0To6|xs:string|minLength,maxLength */
    restrictionType?: string;
    /** AlphaString_Length0To3|xs:string|minLength,maxLength */
    category?: string;
    /** indicator */
    indicator?: Indicator;
    /** miniRules[] */
    miniRules?: Array<MiniRules>;
}
