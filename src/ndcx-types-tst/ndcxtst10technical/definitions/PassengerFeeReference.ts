import { OtherCharacteristics } from "./OtherCharacteristics";

/**
 * passengerFeeReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface PassengerFeeReference {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerFeeRefType?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    passengerFeeRefNumber?: string;
    /** otherCharacteristics */
    otherCharacteristics?: OtherCharacteristics;
}
