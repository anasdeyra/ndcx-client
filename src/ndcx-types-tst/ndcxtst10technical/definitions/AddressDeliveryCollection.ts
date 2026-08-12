import { AddressUsageDetails } from "./AddressUsageDetails";
import { AddressDetails2 } from "./AddressDetails2";
import { RegionDetails1 } from "./RegionDetails1";
import { LocationDetails2 } from "./LocationDetails2";

/**
 * addressDeliveryCollection
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AddressDeliveryCollection {
    /** addressUsageDetails */
    addressUsageDetails?: AddressUsageDetails;
    /** addressDetails */
    addressDetails?: AddressDetails2;
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    city?: string;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    zipCode?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    countryCode?: string;
    /** regionDetails */
    regionDetails?: RegionDetails1;
    /** locationDetails */
    locationDetails?: LocationDetails2;
}
