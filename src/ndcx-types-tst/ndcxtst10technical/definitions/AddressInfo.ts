import { AddressDetails } from "./AddressDetails";
import { RegionDetails } from "./RegionDetails";
import { LocationDetails1 } from "./LocationDetails1";

/**
 * addressInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AddressInfo {
    /** addressDetails */
    addressDetails?: AddressDetails;
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    city?: string;
    /** AlphaNumericString_Length1To17|xs:string|minLength,maxLength */
    zipCode?: string;
    /** regionDetails */
    regionDetails?: RegionDetails;
    /** locationDetails */
    locationDetails?: LocationDetails1;
}
