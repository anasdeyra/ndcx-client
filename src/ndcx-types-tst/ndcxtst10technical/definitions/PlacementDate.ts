import { DateTime11 } from "./DateTime11";

/**
 * placementDate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/QUQPCQ_03_1_1A`
 */
export interface PlacementDate {
    /** NumericInteger_Length1To1|xs:integer|pattern */
    timeMode?: string;
    /** dateTime */
    dateTime?: DateTime11;
}
