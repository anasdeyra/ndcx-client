import { FreeTextDetails6 } from "./FreeTextDetails6";

/**
 * bookingDescriptionInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface BookingDescriptionInfo {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails6;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
