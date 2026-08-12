import { TelephoneNumberDetails } from "./TelephoneNumberDetails";

/**
 * phoneNumber
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PhoneNumber1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    phoneOrEmailType?: string;
    /** telephoneNumberDetails */
    telephoneNumberDetails?: TelephoneNumberDetails;
}
