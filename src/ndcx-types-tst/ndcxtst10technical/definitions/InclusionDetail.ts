
/**
 * inclusionDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface InclusionDetail {
    /** AlphaNumericString_Length0To1|xs:string|minLength,maxLength */
    inclusionIdentifier?: string;
    /** AlphaString_Length3To5|xs:string|minLength,maxLength */
    locationId?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    airportCityQualifier?: string;
}
