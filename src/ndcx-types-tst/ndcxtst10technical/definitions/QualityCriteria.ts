
/**
 * qualityCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface QualityCriteria {
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    risk?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    convenience?: number;
    /** NumericDecimal_Length1To18|xs:decimal */
    value?: number;
}
