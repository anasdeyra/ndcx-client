import { PrefLevel } from "./PrefLevel";

/**
 * FlightCharacteristicsCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FlightCharacteristicsCriteria {
    /** FlightCharacteristicsCodeType|FlightCharacteristicsCodeContentType */
    CharacteristicsCode?: string;
    /** PrefLevel */
    PrefLevel?: PrefLevel;
}
