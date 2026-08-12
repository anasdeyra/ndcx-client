import { TelephoneNumber } from "./TelephoneNumber";

/**
 * phoneNumber
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PhoneNumber {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    phoneOrEmailType?: string;
    /** telephoneNumber */
    telephoneNumber?: TelephoneNumber;
    /** AlphaNumericString_Length1To90|xs:string|minLength,maxLength */
    emailAddress?: string;
}
