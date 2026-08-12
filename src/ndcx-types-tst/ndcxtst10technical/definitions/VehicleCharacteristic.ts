
/**
 * vehicleCharacteristic
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface VehicleCharacteristic {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    vehicleTypeOwner?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    vehicleRentalPrefType?: Array<string>;
}
