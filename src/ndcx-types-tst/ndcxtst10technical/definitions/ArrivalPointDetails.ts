
/**
 * arrivalPointDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface ArrivalPointDetails {
    /** NumericInteger_Length1To3|xs:integer|pattern */
    distance?: string;
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    distanceUnit?: string;
    /** AlphaString_Length3To5|xs:string|minLength,maxLength */
    locationId?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    airportCityQualifier?: string;
    /** AlphaNumericString_Length6To6|xs:string|minLength,maxLength */
    latitude?: string;
    /** AlphaNumericString_Length6To6|xs:string|minLength,maxLength */
    longitude?: string;
}
