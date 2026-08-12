import { CharacteristicCode2 } from "./CharacteristicCode2";
import { SeatProfile3 } from "./SeatProfile3";

/**
 * SeatCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface SeatCriteria2 {
    /** NumberType|xs:decimal */
    SeatRowNumber?: number;
    /** ID_Type|xs:token */
    CabinColumnID?: string;
    /** CharacteristicCode[] */
    CharacteristicCode?: Array<CharacteristicCode2>;
    /** CodeType|xs:token */
    OccupationStatusCode?: string;
    /** SeatProfile[] */
    SeatProfile?: Array<SeatProfile3>;
}
