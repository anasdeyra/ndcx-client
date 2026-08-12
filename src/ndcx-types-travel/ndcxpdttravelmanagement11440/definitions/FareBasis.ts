import { FareBasisCode } from "./FareBasisCode";
import { FareRulesRemarks } from "./FareRulesRemarks";
import { CabinType } from "./CabinType";

/**
 * FareBasis
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FareBasis {
    /** FareBasisCode */
    FareBasisCode?: FareBasisCode;
    /** FareRulesRemarks */
    FareRulesRemarks?: FareRulesRemarks;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    FareBasisCityPair?: string;
    /** xsd:string */
    RBD?: string;
    /** CabinType */
    CabinType?: CabinType;
}
