import { Seat2 } from "./Seat2";

/**
 * SeatAssignment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface SeatAssignment1 {
    /** ID_Type|xs:token */
    DatedOperatingLegRefID?: string;
    /** ID_Type|xs:token */
    ServiceDefinitionRefID?: string;
    /** Seat */
    Seat?: Seat2;
}
