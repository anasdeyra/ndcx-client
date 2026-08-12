import { PrefLevel1 } from "./PrefLevel1";

/**
 * FlightCharacteristicsCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface FlightCharacteristicsCriteria1 {
    /** FlightCharacteristicsCodeType|FlightCharacteristicsCodeContentType */
    CharacteristicsCode?: string;
    /** PrefLevel */
    PrefLevel?: PrefLevel1;
}
