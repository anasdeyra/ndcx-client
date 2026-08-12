import { Associations5 } from "./Associations5";
import { CheckedBags1 } from "./CheckedBags1";
import { CarryOnBags1 } from "./CarryOnBags1";
import { Disclosure1 } from "./Disclosure1";
import { Price4 } from "./Price4";

/**
 * BagDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface BagDetail1 {
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    ValidatingCarrier?: string;
    /** Associations */
    Associations?: Associations5;
    /** CheckedBags */
    CheckedBags?: CheckedBags1;
    /** CarryOnBags */
    CarryOnBags?: CarryOnBags1;
    /** Disclosure */
    Disclosure?: Disclosure1;
    /** Price */
    Price?: Price4;
}
