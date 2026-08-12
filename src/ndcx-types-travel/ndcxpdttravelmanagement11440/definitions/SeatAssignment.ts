import { Seat1 } from "./Seat1";

/**
 * SeatAssignment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface SeatAssignment {
    /** ID_Type|xs:token */
    DatedOperatingLegRefID?: string;
    /** ID_Type|xs:token */
    ServiceDefinitionRefID?: string;
    /** Seat */
    Seat?: Seat1;
}
