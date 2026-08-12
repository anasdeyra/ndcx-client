import { RangeDetails2 } from "./RangeDetails2";

/**
 * period
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Period {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    rangeQualifier?: string;
    /** rangeDetails */
    rangeDetails?: RangeDetails2;
}
