import { VehicleDetails } from "./VehicleDetails";

/**
 * vehicleInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface VehicleInformation1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    category?: string;
    /** vehicleDetails */
    vehicleDetails?: VehicleDetails;
}
