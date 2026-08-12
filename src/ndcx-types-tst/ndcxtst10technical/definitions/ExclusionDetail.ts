
/**
 * exclusionDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface ExclusionDetail {
    /** AlphaString_Length0To1|xs:string|minLength,maxLength */
    exclusionIdentifier?: string;
    /** AlphaString_Length3To5|xs:string|minLength,maxLength */
    locationId?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    airportCityQualifier?: string;
}
