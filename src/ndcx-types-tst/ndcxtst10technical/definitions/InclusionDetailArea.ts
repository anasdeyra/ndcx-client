
/**
 * inclusionDetailArea
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface InclusionDetailArea {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    identifierInclusion?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    areaQualifier?: string;
    /** AlphaString_Length1To5|xs:string|minLength,maxLength */
    areaId?: Array<string>;
}
