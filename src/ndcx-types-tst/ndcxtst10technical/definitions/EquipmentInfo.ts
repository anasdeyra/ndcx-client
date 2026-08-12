import { SizeTypeDetails } from "./SizeTypeDetails";

/**
 * equipmentInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface EquipmentInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** sizeTypeDetails */
    sizeTypeDetails?: SizeTypeDetails;
}
