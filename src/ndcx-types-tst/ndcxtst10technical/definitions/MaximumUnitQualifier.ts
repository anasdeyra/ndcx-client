import { ValueRange } from "./ValueRange";

/**
 * maximumUnitQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MaximumUnitQualifier {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    measurementQualifier?: string;
    /** valueRange */
    valueRange?: ValueRange;
}
