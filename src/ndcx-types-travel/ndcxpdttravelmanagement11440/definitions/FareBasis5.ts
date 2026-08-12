import { FareBasisCode7 } from "./FareBasisCode7";
import { FareRulesRemarks3 } from "./FareRulesRemarks3";
import { CabinType7 } from "./CabinType7";

/**
 * FareBasis
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface FareBasis5 {
    /** FareBasisCode */
    FareBasisCode?: FareBasisCode7;
    /** FareRulesRemarks */
    FareRulesRemarks?: FareRulesRemarks3;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    FareBasisCityPair?: string;
    /** xs:string */
    RBD?: string;
    /** CabinType */
    CabinType?: CabinType7;
}
