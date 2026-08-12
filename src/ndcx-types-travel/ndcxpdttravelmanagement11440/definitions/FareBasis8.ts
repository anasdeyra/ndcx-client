import { FareBasisCode10 } from "./FareBasisCode10";
import { FareRulesRemarks5 } from "./FareRulesRemarks5";
import { CabinType11 } from "./CabinType11";

/**
 * FareBasis
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface FareBasis8 {
    /** FareBasisCode */
    FareBasisCode?: FareBasisCode10;
    /** FareRulesRemarks */
    FareRulesRemarks?: FareRulesRemarks5;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    FareBasisCityPair?: string;
    /** xs:string */
    RBD?: string;
    /** CabinType */
    CabinType?: CabinType11;
}
