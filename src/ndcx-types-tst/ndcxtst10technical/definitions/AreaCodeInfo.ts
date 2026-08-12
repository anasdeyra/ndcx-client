import { FirstLocationDetails4 } from "./FirstLocationDetails4";

/**
 * areaCodeInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AreaCodeInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    locationType?: string;
    /** firstLocationDetails */
    firstLocationDetails?: FirstLocationDetails4;
}
