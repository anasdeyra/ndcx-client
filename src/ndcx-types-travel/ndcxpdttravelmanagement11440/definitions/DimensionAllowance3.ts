import { ApplicableParty1 } from "./ApplicableParty1";
import { Dimensions1 } from "./Dimensions1";
import { Descriptions2 } from "./Descriptions2";

/**
 * DimensionAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface DimensionAllowance3 {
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
    ApplicableParty?: ApplicableParty1;
    /** SizeUnitSimpleType|xs:string|Centimeter,Inch */
    DimensionUOM?: string;
    /** xs:string */
    MaxLinear?: string;
    /** xs:string */
    MinLinear?: string;
    /** Dimensions[] */
    Dimensions?: Array<Dimensions1>;
    /** ProperNameSimpleType|xs:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions2;
}
