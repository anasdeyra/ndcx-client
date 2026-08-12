import { LocationForcing } from "./LocationForcing";

/**
 * requestedSegmentRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface RequestedSegmentRef {
    /** NumericInteger_Length1To2|xs:integer|pattern */
    segRef?: string;
    /** locationForcing[] */
    locationForcing?: Array<LocationForcing>;
}
