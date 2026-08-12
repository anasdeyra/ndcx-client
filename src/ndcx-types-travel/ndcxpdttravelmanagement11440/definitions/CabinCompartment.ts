import { CabinType8 } from "./CabinType8";
import { CabinComponent } from "./CabinComponent";
import { SeatRow } from "./SeatRow";

/**
 * CabinCompartment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface CabinCompartment {
    /** CodeType|xs:token */
    DeckCode?: string;
    /** NumberType|xs:decimal */
    FirstRowNumber?: number;
    /** NumberType|xs:decimal */
    LastRowNumber?: number;
    /** ID_Type|xs:token */
    ColumnID?: Array<string>;
    /** CabinType */
    CabinType?: CabinType8;
    /** CabinComponent[] */
    CabinComponent?: Array<CabinComponent>;
    /** SeatRow[] */
    SeatRow?: Array<SeatRow>;
}
