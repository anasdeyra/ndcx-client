import { FareBasisCode9 } from "./FareBasisCode9";
import { FareRulesRemarks4 } from "./FareRulesRemarks4";
import { CabinType10 } from "./CabinType10";

/**
 * FareBasis
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface FareBasis6 {
    /** FareBasisCode */
    FareBasisCode?: FareBasisCode9;
    /** FareRulesRemarks */
    FareRulesRemarks?: FareRulesRemarks4;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    FareBasisCityPair?: string;
    /** xs:string */
    RBD?: string;
    /** CabinType */
    CabinType?: CabinType10;
}
