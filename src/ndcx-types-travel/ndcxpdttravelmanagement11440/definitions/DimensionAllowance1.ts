import { ApplicableParty } from "./ApplicableParty";
import { Dimensions } from "./Dimensions";
import { Descriptions } from "./Descriptions";

/**
 * DimensionAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface DimensionAllowance1 {
    /** a */
    0?: string;
    /** n */
    1?: string;
    /** n */
    2?: string;
    /** o */
    3?: string;
    /** t */
    4?: string;
    /** a */
    5?: string;
    /** t */
    6?: string;
    /** i */
    7?: string;
    /** o */
    8?: string;
    /** n */
    9?: string;
    /** ApplicableParty */
    ApplicableParty?: ApplicableParty;
    /** SizeUnitSimpleType|xsd:string|Centimeter,Inch */
    DimensionUOM?: string;
    /** xsd:string */
    MaxLinear?: string;
    /** xsd:string */
    MinLinear?: string;
    /** Dimensions[] */
    Dimensions?: Array<Dimensions>;
    /** ProperNameSimpleType|xsd:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions;
}
