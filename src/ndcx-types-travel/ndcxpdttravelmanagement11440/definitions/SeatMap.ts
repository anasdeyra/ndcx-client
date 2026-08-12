import { CabinCompartment } from "./CabinCompartment";

/**
 * SeatMap
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface SeatMap {
    /** ID_Type|xs:token */
    PaxSegmentRefID?: string;
    /** ID_Type|xs:token */
    DatedOperatingLegRefID?: string;
    /** CabinCompartment[] */
    CabinCompartment?: Array<CabinCompartment>;
}
