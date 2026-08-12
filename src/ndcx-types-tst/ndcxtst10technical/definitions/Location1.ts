
/**
 * location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface Location1 {
    /** AlphaString_Length3To5|xs:string|minLength,maxLength */
    locationId?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    airportCityQualifier?: string;
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    terminal?: string;
}
