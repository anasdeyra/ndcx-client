import { RangeDetails4 } from "./RangeDetails4";

/**
 * scanRange
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/QDQLRQ_11_1_1A`
 */
export interface ScanRange {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    rangeQualifier?: string;
    /** rangeDetails[] */
    rangeDetails?: Array<RangeDetails4>;
}
