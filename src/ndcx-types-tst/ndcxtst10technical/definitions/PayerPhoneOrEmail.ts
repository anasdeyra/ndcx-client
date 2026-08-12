import { TelephoneNumberDetails1 } from "./TelephoneNumberDetails1";

/**
 * payerPhoneOrEmail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PayerPhoneOrEmail {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    phoneOrEmailType?: string;
    /** telephoneNumberDetails */
    telephoneNumberDetails?: TelephoneNumberDetails1;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    emailAddress?: string;
}
