
/**
 * insuranceTravelerDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface InsuranceTravelerDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** AlphaString_Length1To60|xs:string|minLength,maxLength */
    travellerSurname?: string;
    /** AlphaString_Length1To60|xs:string|minLength,maxLength */
    travellerGivenName?: string;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    travellerReferenceNumber?: string;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    passengerBirthdate?: string;
}
