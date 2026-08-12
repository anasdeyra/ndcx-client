import { VehicleCharacteristic } from "./VehicleCharacteristic";
import { VehicleInfo } from "./VehicleInfo";
import { FreeTextDetails5 } from "./FreeTextDetails5";

/**
 * vehicleInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface VehicleInformation {
    /** vehicleCharacteristic */
    vehicleCharacteristic?: VehicleCharacteristic;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    vehSpecialEquipment?: Array<string>;
    /** vehicleInfo[] */
    vehicleInfo?: Array<VehicleInfo>;
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails5;
    /** AlphaNumericString_Length1To55|xs:string|minLength,maxLength */
    carModel?: string;
}
