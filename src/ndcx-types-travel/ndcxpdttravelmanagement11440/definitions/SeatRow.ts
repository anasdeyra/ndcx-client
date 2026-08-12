import { Seat5 } from "./Seat5";

/**
 * SeatRow
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface SeatRow {
    /** NumberType|xs:decimal */
    RowNumber?: number;
    /** CodeType|xs:token */
    CharacteristicsCode?: Array<string>;
    /** Seat[] */
    Seat?: Array<Seat5>;
}
