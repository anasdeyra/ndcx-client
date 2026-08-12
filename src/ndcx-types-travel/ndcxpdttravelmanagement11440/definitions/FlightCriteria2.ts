import { Aircraft2 } from "./Aircraft2";
import { CabinType9 } from "./CabinType9";
import { FlightCharacteristicsCriteria2 } from "./FlightCharacteristicsCriteria2";
import { IataAircraftType4 } from "./IataAircraftType4";
import { Rbd2 } from "./Rbd2";
import { PrefLevel3 } from "./PrefLevel3";

/**
 * FlightCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface FlightCriteria2 {
    /** Aircraft[] */
    Aircraft?: Array<Aircraft2>;
    /** Cabin[] */
    Cabin?: Array<CabinType9>;
    /** FlightCharacteristicsCriteria[] */
    FlightCharacteristicsCriteria?: Array<FlightCharacteristicsCriteria2>;
    /** IATA_Aircraft[] */
    IATA_Aircraft?: Array<IataAircraftType4>;
    /** RBD[] */
    RBD?: Array<Rbd2>;
    /** WaitListCriteria */
    WaitListCriteria?: PrefLevel3;
}
