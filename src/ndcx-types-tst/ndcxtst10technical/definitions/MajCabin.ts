import { BookingClassDetails } from "./BookingClassDetails";

/**
 * majCabin
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface MajCabin {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    productDetailsQualifier?: string;
    /** bookingClassDetails[] */
    bookingClassDetails?: Array<BookingClassDetails>;
}
