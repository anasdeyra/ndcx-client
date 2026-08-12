
/**
 * location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface Location {
    /** AlphaString_Length3To5|xs:string|minLength,maxLength */
    locationId?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    airportCityQualifier?: string;
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    terminal?: string;
}
