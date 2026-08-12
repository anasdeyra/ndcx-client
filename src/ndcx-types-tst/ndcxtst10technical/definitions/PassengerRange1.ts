import { RangeDetails1 } from "./RangeDetails1";

/**
 * passengerRange
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface PassengerRange1 {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    rangeQualifier?: string;
    /** rangeDetails[] */
    rangeDetails?: Array<RangeDetails1>;
}
