import { FareBasisCode6 } from "./FareBasisCode6";
import { FareRulesRemarks2 } from "./FareRulesRemarks2";
import { CabinType5 } from "./CabinType5";

/**
 * FareBasis
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface FareBasis4 {
    /** FareBasisCode */
    FareBasisCode?: FareBasisCode6;
    /** FareRulesRemarks */
    FareRulesRemarks?: FareRulesRemarks2;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    FareBasisCityPair?: string;
    /** xs:string */
    RBD?: string;
    /** CabinType */
    CabinType?: CabinType5;
}
