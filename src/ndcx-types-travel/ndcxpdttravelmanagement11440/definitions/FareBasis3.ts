import { FareBasisCode3 } from "./FareBasisCode3";
import { FareRulesRemarks1 } from "./FareRulesRemarks1";
import { CabinType3 } from "./CabinType3";

/**
 * FareBasis
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface FareBasis3 {
    /** FareBasisCode */
    FareBasisCode?: FareBasisCode3;
    /** FareRulesRemarks */
    FareRulesRemarks?: FareRulesRemarks1;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    FareBasisCityPair?: string;
    /** xs:string */
    RBD?: string;
    /** CabinType */
    CabinType?: CabinType3;
}
