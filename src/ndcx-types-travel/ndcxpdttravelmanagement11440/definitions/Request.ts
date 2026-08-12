import { DataLists } from "./DataLists";
import { Metadata } from "./Metadata";
import { OriginDest1 } from "./OriginDest1";
import { PricedOffer } from "./PricedOffer";
import { ResponseParameters } from "./ResponseParameters";
import { ShoppingCriteria } from "./ShoppingCriteria";

/**
 * Request
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Request {
    /** DataLists */
    DataLists?: DataLists;
    /** Metadata */
    Metadata?: Metadata;
    /** OriginDest */
    OriginDest?: OriginDest1;
    /** PricedOffer */
    PricedOffer?: PricedOffer;
    /** ResponseParameters */
    ResponseParameters?: ResponseParameters;
    /** ShoppingCriteria */
    ShoppingCriteria?: ShoppingCriteria;
}
