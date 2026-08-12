import { RangeDetails3 } from "./RangeDetails3";

/**
 * occupancynInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface OccupancynInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    rangeQualifier?: string;
    /** rangeDetails */
    rangeDetails?: RangeDetails3;
}
