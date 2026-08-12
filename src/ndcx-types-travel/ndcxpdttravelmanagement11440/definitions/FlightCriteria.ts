import { Aircraft } from "./Aircraft";
import { CabinType1 } from "./CabinType1";
import { FlightCharacteristicsCriteria } from "./FlightCharacteristicsCriteria";
import { IataAircraftType } from "./IataAircraftType";
import { Rbd } from "./Rbd";
import { PrefLevel } from "./PrefLevel";

/**
 * FlightCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FlightCriteria {
    /** Aircraft[] */
    Aircraft?: Array<Aircraft>;
    /** Cabin[] */
    Cabin?: Array<CabinType1>;
    /** FlightCharacteristicsCriteria[] */
    FlightCharacteristicsCriteria?: Array<FlightCharacteristicsCriteria>;
    /** IATA_Aircraft[] */
    IATA_Aircraft?: Array<IataAircraftType>;
    /** RBD[] */
    RBD?: Array<Rbd>;
    /** WaitListCriteria */
    WaitListCriteria?: PrefLevel;
}
