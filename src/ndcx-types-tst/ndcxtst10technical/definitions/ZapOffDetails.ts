
/**
 * zapOffDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface ZapOffDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    zapOffType?: string;
    /** NumericDecimal_Length1To11|xs:decimal */
    zapOffAmount?: number;
    /** NumericInteger_Length1To8|xs:integer|pattern */
    zapOffPercentage?: string;
}
