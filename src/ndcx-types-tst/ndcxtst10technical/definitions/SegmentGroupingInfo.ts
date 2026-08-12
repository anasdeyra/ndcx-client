import { MarriageDetail } from "./MarriageDetail";

/**
 * segmentGroupingInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SegmentGroupingInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    groupingCode?: string;
    /** marriageDetail[] */
    marriageDetail?: Array<MarriageDetail>;
}
