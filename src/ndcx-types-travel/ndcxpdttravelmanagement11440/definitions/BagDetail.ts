import { CheckedBags } from "./CheckedBags";
import { CarryOnBags } from "./CarryOnBags";
import { Disclosure } from "./Disclosure";
import { Price2 } from "./Price2";
import { BagDetailAssociation } from "./BagDetailAssociation";

/**
 * BagDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BagDetail {
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    ValidatingCarrier?: string;
    /** CheckedBags */
    CheckedBags?: CheckedBags;
    /** CarryOnBags */
    CarryOnBags?: CarryOnBags;
    /** Disclosure */
    Disclosure?: Disclosure;
    /** Price */
    Price?: Price2;
    /** BagDetailAssociation */
    BagDetailAssociation?: BagDetailAssociation;
}
