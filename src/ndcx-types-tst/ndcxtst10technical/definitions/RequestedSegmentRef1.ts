import { LocationForcing1 } from "./LocationForcing1";

/**
 * requestedSegmentRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface RequestedSegmentRef1 {
    /** NumericInteger_Length1To2|xs:integer|pattern */
    segRef?: string;
    /** locationForcing[] */
    locationForcing?: Array<LocationForcing1>;
}
