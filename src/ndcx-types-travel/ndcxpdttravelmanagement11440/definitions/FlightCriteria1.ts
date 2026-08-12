import { Aircraft1 } from "./Aircraft1";
import { CabinTypeCriteria } from "./CabinTypeCriteria";
import { FlightCharacteristicsCriteria1 } from "./FlightCharacteristicsCriteria1";
import { IataAircraft } from "./IataAircraft";
import { Rbd1 } from "./Rbd1";
import { PrefLevel1 } from "./PrefLevel1";

/**
 * FlightCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface FlightCriteria1 {
    /** Aircraft[] */
    Aircraft?: Array<Aircraft1>;
    /** Cabin[] */
    Cabin?: Array<CabinTypeCriteria>;
    /** FlightCharacteristicsCriteria[] */
    FlightCharacteristicsCriteria?: Array<FlightCharacteristicsCriteria1>;
    /** IATA_Aircraft[] */
    IATA_Aircraft?: Array<IataAircraft>;
    /** RBD[] */
    RBD?: Array<Rbd1>;
    /** WaitListCriteria */
    WaitListCriteria?: PrefLevel1;
}
