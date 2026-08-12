import { OtherAmount } from "./OtherAmount";
import { QualityCriteria } from "./QualityCriteria";

/**
 * details
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface Details {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    identifier?: string;
    /** AlphaNumericString_Length1To18|xs:string|minLength,maxLength */
    totalAmount?: string;
    /** AlphaNumericString_Length1To18|xs:string|minLength,maxLength */
    totalTaxes?: string;
    /** otherAmount[] */
    otherAmount?: Array<OtherAmount>;
    /** qualityCriteria */
    qualityCriteria?: QualityCriteria;
}
