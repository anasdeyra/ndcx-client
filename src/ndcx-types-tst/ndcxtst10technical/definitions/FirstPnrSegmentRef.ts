
/**
 * firstPnrSegmentRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FirstPnrSegmentRef {
    /** NumericInteger_Length0To35|xs:integer|pattern */
    pnrSegmentTattoo?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    pnrSegmentQualifier?: string;
}
