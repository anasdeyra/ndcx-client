import { Desc5 } from "./Desc5";
import { SeatKeywords } from "./SeatKeywords";

/**
 * SeatProfile
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface SeatProfile2 {
    /** ID_Type|xs:token */
    SeatProfileID?: string;
    /** xs:decimal */
    SeatWidthMeasure?: number;
    /** CodeType|xs:token */
    CharacteristicCode?: string;
    /** xs:decimal */
    SeatPitchMeasure?: number;
    /** Desc[] */
    Desc?: Array<Desc5>;
    /** SeatKeywords[] */
    SeatKeywords?: Array<SeatKeywords>;
}
