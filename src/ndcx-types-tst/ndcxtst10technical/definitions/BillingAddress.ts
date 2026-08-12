import { AddressDetails4 } from "./AddressDetails4";

/**
 * billingAddress
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface BillingAddress {
    /** addressDetails */
    addressDetails?: AddressDetails4;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    city?: string;
    /** AlphaNumericString_Length1To17|xs:string|minLength,maxLength */
    zipCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    countryCode?: string;
}
