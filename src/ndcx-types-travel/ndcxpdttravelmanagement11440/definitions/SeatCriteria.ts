import { CharacteristicCode } from "./CharacteristicCode";
import { SeatProfile } from "./SeatProfile";

/**
 * SeatCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface SeatCriteria {
    /** NumberType|xs:decimal */
    SeatRowNumber?: number;
    /** ID_Type|xsd:token */
    CabinColumnID?: string;
    /** CharacteristicCode[] */
    CharacteristicCode?: Array<CharacteristicCode>;
    /** CodeType|xs:token */
    OccupationStatusCode?: string;
    /** SeatProfile[] */
    SeatProfile?: Array<SeatProfile>;
}
