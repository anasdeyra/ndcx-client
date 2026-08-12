import { AddressDetails3 } from "./AddressDetails3";
import { RegionDetails2 } from "./RegionDetails2";

/**
 * address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Address1 {
    /** addressDetails */
    addressDetails?: AddressDetails3;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    city?: string;
    /** AlphaNumericString_Length1To17|xs:string|minLength,maxLength */
    zipCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    countryCode?: string;
    /** regionDetails */
    regionDetails?: RegionDetails2;
}
