import { PrefLevel3 } from "./PrefLevel3";

/**
 * FlightCharacteristicsCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface FlightCharacteristicsCriteria2 {
    /** FlightCharacteristicsCodeType|FlightCharacteristicsCodeContentType */
    CharacteristicsCode?: string;
    /** PrefLevel */
    PrefLevel?: PrefLevel3;
}
