import { DateTimeDetails1 } from "./DateTimeDetails1";
import { ProductTypeDetails } from "./ProductTypeDetails";

/**
 * reservationInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface ReservationInfo {
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    booking?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    identifier?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    itemNumber?: string;
    /** dateTimeDetails */
    dateTimeDetails?: DateTimeDetails1;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    designator?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    movementType?: string;
    /** productTypeDetails */
    productTypeDetails?: ProductTypeDetails;
}
