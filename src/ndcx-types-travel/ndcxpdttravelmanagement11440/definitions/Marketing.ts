import { Images } from "./Images";
import { Links } from "./Links";
import { Remarks } from "./Remarks";

/**
 * Marketing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Marketing {
    /** Images[] */
    Images?: Array<Images>;
    /** Links[] */
    Links?: Array<Links>;
    /** Remarks */
    Remarks?: Remarks;
}
