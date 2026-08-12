import { RangeDetails } from "./RangeDetails";

/**
 * passengerRange
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface PassengerRange {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    rangeQualifier?: string;
    /** rangeDetails[] */
    rangeDetails?: Array<RangeDetails>;
}
