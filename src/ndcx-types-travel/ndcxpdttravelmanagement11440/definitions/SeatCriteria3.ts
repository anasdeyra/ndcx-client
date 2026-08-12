import { CharacteristicCode3 } from "./CharacteristicCode3";
import { SeatProfile5 } from "./SeatProfile5";

/**
 * SeatCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface SeatCriteria3 {
    /** NumberType|xs:decimal */
    SeatRowNumber?: number;
    /** ID_Type|xs:token */
    CabinColumnID?: string;
    /** CharacteristicCode[] */
    CharacteristicCode?: Array<CharacteristicCode3>;
    /** CodeType|xs:token */
    OccupationStatusCode?: string;
    /** SeatProfile[] */
    SeatProfile?: Array<SeatProfile5>;
}
