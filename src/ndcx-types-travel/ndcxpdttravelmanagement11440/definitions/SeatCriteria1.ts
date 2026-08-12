import { CharacteristicCode1 } from "./CharacteristicCode1";
import { SeatProfile1 } from "./SeatProfile1";

/**
 * SeatCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface SeatCriteria1 {
    /** NumberType|xs:decimal */
    SeatRowNumber?: number;
    /** ID_Type|xs:token */
    CabinColumnID?: string;
    /** CharacteristicCode[] */
    CharacteristicCode?: Array<CharacteristicCode1>;
    /** CodeType|xs:token */
    OccupationStatusCode?: string;
    /** SeatProfile[] */
    SeatProfile?: Array<SeatProfile1>;
}
