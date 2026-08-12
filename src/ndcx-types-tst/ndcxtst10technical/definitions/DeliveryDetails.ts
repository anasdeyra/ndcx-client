import { PackageDetails } from "./PackageDetails";

/**
 * deliveryDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DeliveryDetails {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    packageType?: string;
    /** packageDetails */
    packageDetails?: PackageDetails;
}
